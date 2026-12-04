const configuredPath = process.env.UPTIME_KUMA_BASE_PATH || "/";

if (!/^\/(?:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/?)?$/.test(configuredPath)) {
    throw new Error("UPTIME_KUMA_BASE_PATH must be an absolute URL path, such as /uptime/");
}

const basePath = configuredPath.endsWith("/") ? configuredPath : configuredPath + "/";

/**
 * Convert an internal root-relative path into a URL on the public mount.
 * @param {string} path Internal URL path or external URL
 * @returns {string} Public URL
 */
function withBasePath(path) {
    if (path?.startsWith("/") && !path.startsWith("//")) {
        return basePath + path.slice(1);
    }
    return path;
}

module.exports = { basePath, withBasePath };
