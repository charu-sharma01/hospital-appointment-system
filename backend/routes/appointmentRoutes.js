const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  bookAppointment,
  getAppointments,
  cancelAppointment
} = require("../controllers/appointmentController");

router.post("/book", auth, bookAppointment);
router.get("/", auth, getAppointments);
router.put("/:id/cancel", auth, cancelAppointment);

module.exports = router;