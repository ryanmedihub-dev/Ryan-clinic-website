import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import CostPage from "../models/CostPage.js";
import ApplyForm from "../models/ApplyForm.js";
import Blog from "../models/blog.js";
import Doctors from "../models/Doctors.js";
import Gallery from "../models/gallery.js";
import HairFallPage from "../models/hairFallPage.js";
import Leads from "../models/leads.js";
import LoginAttempt from "../models/LoginAttempt.js";
import PRPSubmission from "../models/PRPSubmission.js";
import Services from "../models/services.js";
import Sliders from "../models/sliders.js";
import SurgeonPage from "../models/SurgeonPage.js";
import SurgeryPage from "../models/surgeryPage.js";
import Tracker from "../models/Tracker.js";
import User from "../models/user.js";

test("Mongoose 9: all core models compile and register cleanly without DB connection", () => {
  const models = [
    CostPage,
    ApplyForm,
    Blog,
    Doctors,
    Gallery,
    HairFallPage,
    Leads,
    LoginAttempt,
    PRPSubmission,
    Services,
    Sliders,
    SurgeonPage,
    SurgeryPage,
    Tracker,
    User,
  ];
  for (const m of models) {
    assert.ok(m && typeof m.modelName === "string" && m.modelName.length > 0);
  }
  assert.ok(mongoose.version.startsWith("9."), `Expected Mongoose 9.x, got ${mongoose.version}`);
});

test("Mongoose 9: CostPage pre('validate') hook normalizes invalid/missing pageType without next() callback", async () => {
  const docInvalid = new CostPage({
    slug: "test-cost-page",
    title: "Test Cost Page",
    pageType: "unexpected-type",
  });
  await docInvalid.validate();
  assert.equal(docInvalid.pageType, "hair-transplant");

  const docPrp = new CostPage({
    slug: "test-prp-cost-page",
    title: "Test PRP Cost Page",
    pageType: "prp",
  });
  await docPrp.validate();
  assert.equal(docPrp.pageType, "prp");
});
