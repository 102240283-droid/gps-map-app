// GET /api/config  (Vercel Serverless Function)
// Returns the settings the web page needs. The values come from the
// Environment Variables of the Vercel project, so no secret is
// stored in the GitHub repository.
module.exports = (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
        mapKey: process.env.MAPTILER_KEY,
        storageAccount: process.env.STORAGE_ACCOUNT || "",
        container: process.env.GPS_CONTAINER || "gps-data"
    });
};
