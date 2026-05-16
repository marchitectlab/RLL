import { Router } from "express";
import path from "path";
import fs from "fs";

const router = Router();

router.get("/download/debug-apk", (req, res) => {
  const apkPath = path.join(process.cwd(), "../../RLL-Mobile.apk");
  if (!fs.existsSync(apkPath)) {
    res.status(404).json({ error: "APK not found" });
    return;
  }
  res.setHeader("Content-Type", "application/vnd.android.package-archive");
  res.setHeader("Content-Disposition", 'attachment; filename="RLL-Mobile-debug.apk"');
  res.sendFile(apkPath);
});

router.get("/download/release-apk", (req, res) => {
  const apkPath = path.join(process.cwd(), "../../RLL-Mobile-release.apk");
  if (!fs.existsSync(apkPath)) {
    res.status(404).json({ error: "Release APK not ready yet. Check back shortly." });
    return;
  }
  res.setHeader("Content-Type", "application/vnd.android.package-archive");
  res.setHeader("Content-Disposition", 'attachment; filename="RLL-Mobile-release.apk"');
  res.sendFile(apkPath);
});

export default router;
