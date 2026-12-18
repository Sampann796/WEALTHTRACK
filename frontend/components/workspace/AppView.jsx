"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, LockKeyhole } from "lucide-react";
import { api } from "../../lib/api";
import { summarizePortfolio } from "../../lib/portfolio";
import Header from "../layout/Header";
import Sidebar from "../layout/Sidebar";
import InvestmentModal from "../investments/InvestmentModal";
import InvestmentDetailModal from "../investments/InvestmentDetailModal";
import InvestmentsTab from "./InvestmentsTab";
import OverviewTab from "./OverviewTab";
import PortfolioTab from "./PortfolioTab";
import ProductsTab from "./ProductsTab";
import ProfileTab from "./ProfileTab";

/**
 * AppView — Main authenticated workspace container.
 * Coordinates active tab navigation, product catalogue loading, profile refresh,
 * the Add Investment modal, and transient toast notifications.
 */
export default function AppView({ user, token, onSignOut }) {
  const [current, setCurrent] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedInvestmentId, setSelectedInvestmentId] = useState(null);
  const [toast, setToast] = useState("");
  const [profile, setProfile] = useState(user || null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [investments, setInvestments] = useState([]);
  const [investmentsLoading, setInvestmentsLoading] = useState(false);
  const [investmentsError, setInvestmentsError] = useState("");

  async function loadProducts() {
    setProductsLoading(true);
    setProductsError("");
    try {
      const data = await api("/products");
      setProducts(data?.products || []);
    } catch (e) {
      setProductsError(e.message);
    } finally {
      setProductsLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  const activeProducts = useMemo(
    () => products.filter((p) => p.is_active !== false),
    [products]
  );

  const portfolioSummary = useMemo(
    () => summarizePortfolio(investments),
    [investments]
  );

  async function refreshProfile(showSuccessMessage = false) {
    if (!token) return;
    setProfileLoading(true);
    setProfileError("");
    if (showSuccessMessage) setProfileMessage("");
    try {
      const data = await api("/profile", { token });
      if (data?.user) {
        setProfile(data.user);
      }
      if (showSuccessMessage) {
        setProfileMessage("Profile verified with your account.");
      }
    } catch (e) {
      setProfileError(e.message);
    } finally {
      setProfileLoading(false);
    }
  }

  async function loadInvestments() {
    if (!token) return;
    setInvestmentsLoading(true);
    setInvestmentsError("");
    try {
      const res = await api("/investments?limit=100", { token });
      const list = Array.isArray(res?.data) ? res.data : res?.data?.investments || [];
      setInvestments(list);
    } catch (e) {
      setInvestmentsError(e.message);
    } finally {
      setInvestmentsLoading(false);
    }
  }

  useEffect(() => {
    refreshProfile(false);
    loadInvestments();
  }, [token]);

  return (
    <div className="min-h-screen">
      <Sidebar
        current={current}
        setCurrent={setCurrent}
        user={user}
        onSignOut={onSignOut}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="min-h-screen lg:pl-[252px]">
        <Header
          current={current}
          user={user}
          onAdd={() => setShowModal(true)}
          setMobileOpen={setMobileOpen}
        />

        <main key={current} className="mx-auto max-w-[1320px] animate-workspace-enter px-5 py-7 md:px-9 md:py-9">
          {current === "Overview" && (
            <OverviewTab
              products={products}
              productsLoading={productsLoading}
              productsError={productsError}
              summary={portfolioSummary}
              investmentsLoading={investmentsLoading}
              onAdd={() => setShowModal(true)}
              onNavigate={setCurrent}
              onRetryProducts={loadProducts}
            />
          )}

          {current === "Investments" && (
            <InvestmentsTab
              investments={investments}
              products={activeProducts}
              loading={investmentsLoading}
              error={investmentsError}
              onRetry={loadInvestments}
              onAdd={() => setShowModal(true)}
              onSelect={(id) => setSelectedInvestmentId(id)}
            />
          )}

          {current === "Portfolio" && (
            <PortfolioTab
              summary={portfolioSummary}
              loading={investmentsLoading}
              error={investmentsError}
              onRetry={loadInvestments}
              onAdd={() => setShowModal(true)}
              onSelect={(id) => setSelectedInvestmentId(id)}
            />
          )}

          {current === "Products" && (
            <ProductsTab
              products={products}
              productsLoading={productsLoading}
              productsError={productsError}
              onRetryProducts={loadProducts}
            />
          )}

          {current === "Profile" && (
            <ProfileTab
              profile={profile}
              loading={profileLoading}
              error={profileError}
              profileMessage={profileMessage}
              onRefreshProfile={() => refreshProfile(true)}
            />
          )}

          <footer className="mt-8 flex items-center justify-between border-t border-slateblue/10 pt-4 text-[9px] text-slateblue/35">
            <span>Thoughtfully built for your financial life</span>
            <span className="flex items-center gap-1.5">
              <LockKeyhole size={10} />
              Protected workspace
            </span>
          </footer>
        </main>
      </div>

      {showModal && (
        <InvestmentModal
          products={activeProducts}
          token={token}
          onClose={() => setShowModal(false)}
          onCreated={loadInvestments}
          notify={setToast}
        />
      )}

      {selectedInvestmentId && (
        <InvestmentDetailModal
          investmentId={selectedInvestmentId}
          token={token}
          onClose={() => setSelectedInvestmentId(null)}
          onUpdated={(msg) => {
            loadInvestments();
            if (msg) setToast(msg);
          }}
          onDeleted={(deletedId, msg) => {
            setSelectedInvestmentId(null);
            setInvestments((prev) => prev.filter((item) => item.id !== deletedId));
            loadInvestments();
            if (msg) setToast(msg);
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl bg-deepteal px-4 py-3 text-[10px] font-semibold text-white shadow-xl animate-toast-slide"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-teal">
            <Check size={12} />
          </span>
          {toast}
        </div>
      )}
    </div>
  );
}
