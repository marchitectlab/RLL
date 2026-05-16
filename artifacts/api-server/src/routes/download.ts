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
    res.status(404).json({ error: "Release APK not ready yet." });
    return;
  }
  res.setHeader("Content-Type", "application/vnd.android.package-archive");
  res.setHeader("Content-Disposition", 'attachment; filename="RLL-Mobile-release.apk"');
  res.sendFile(apkPath);
});

router.get("/download/release-aab", (req, res) => {
  const aabPath = path.join(process.cwd(), "../../RLL-Mobile-release.aab");
  if (!fs.existsSync(aabPath)) {
    res.status(404).json({ error: "AAB not ready yet." });
    return;
  }
  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Disposition", 'attachment; filename="RLL-Mobile-release.aab"');
  res.sendFile(aabPath);
});

export default router;
