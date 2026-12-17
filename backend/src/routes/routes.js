const express = require("express");
const { register, login, getProfile } = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const products = require("../controllers/product.controller");
const validate = require("../middleware/validate.middleware");
const { registerSchema, loginSchema } = require("../validators/auth.validator");
const { addInvestment, getInvestments } = require("../controllers/investments.controller");
const { investmentsSchema, getInvestmentsQuerySchema } = require("../validators/investments.validator");
// const {transactionsSchema} = require("../validators/transaction.validator");

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

router.get("/profile", authMiddleware, getProfile);

router.get("/products", products);

router.post("/investments", authMiddleware, validate(investmentsSchema), addInvestment);
router.get("/investments", authMiddleware, validate(getInvestmentsQuerySchema, "query"), getInvestments);

module.exports = router;