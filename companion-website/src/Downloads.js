import React, { useEffect, useState } from "react";
import { useRouteMatch, Link } from "react-router-dom";
import downloads from "./downloads.json";
import queryString from "query-string";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { PREZOS, RESOURCES, DOWNLOADS } from "./URLs";

export function downloadFileFromQuery() {
  // eslint-disable-next-line no-restricted-globals
  const params = queryString.parse(location.search);

  if (Object.keys(params).length > 0) {
    // Get the ID of the requested file
    const fileId = Object.keys(params)[0];

    // Try to download the file if it was found
    if (!downloadFileShort(fileId, false)) {
      return `Unable to find the file for download`;
    }
  }
}

export function downloadFileShort(shortName, openInNewTab = true) {
  // Find the file
  var requestedDownload = downloads.find(
    (download) =>
      shortName.trim().toUpperCase() === download.short.toUpperCase()
  );

  // Download the file if we found it
  if (requestedDownload) {
    if (openInNewTab) {
      downloadFile(requestedDownload.file);
    } else {
      document.location = `files\\${requestedDownload.file}`;
    }
    return true;
  }

  return false;
}

export function downloadFile(file) {
  window.open(`files\\${file}`);
}

const FILETYPE_ALL = null;
const FILETYPE_PPTX = "pptx";
const FILETYPE_DOWNLOADS = "downloads";

export function isSlide(download) {
  return download.title.startsWith("Slides: ");
}

export function filterFiles(downloads, fileType) {
  return downloads.filter((download) => {
    if (!fileType) {
      return true;
    } else if (fileType === FILETYPE_PPTX) {
      return isSlide(download);
    } else if (fileType === FILETYPE_DOWNLOADS) {
      return !isSlide(download);
    }

    return true;
  });
}

export function searchFiles(downloads, search) {
  return downloads.filter((download) => {
    if (!search) {
      return true;
    } else {
      const searchLower = search.toLowerCase();
      return Object.values(download).some(
        (value) =>
          typeof value === "string" && value.toLowerCase().includes(searchLower)
      );
    }
  });
}

const FILTERS = [
  { label: "All", to: RESOURCES, type: FILETYPE_ALL },
  { label: "Slides", to: PREZOS, type: FILETYPE_PPTX },
  { label: "Books", to: DOWNLOADS, type: FILETYPE_DOWNLOADS },
];

/**
 * Make a short link to the download.
 * @param {object} download The file entry.
 */
export const makeShortLink = (download) => {
  // Change the domain so that it is easier to make sense of the lowercase "l"
  const domain = document.location.origin.replace("ai1l", "Ai1L");
  return `${domain}?${download.short}`;
};

const displayTitle = (download) =>
  isSlide(download) ? download.title.replace(/^Slides: /, "") : download.title;

const Downloads = () => {
  const [fileType, setFileType] = useState(FILETYPE_ALL);
  const [copied, setCopied] = useState(null);
  const [search, setSearch] = useState("");

  const match = useRouteMatch();

  // Determine the file type based on the React router
  useEffect(() => {
    if (match.path === PREZOS) {
      setFileType(FILETYPE_PPTX);
    } else if (match.path === DOWNLOADS) {
      setFileType(FILETYPE_DOWNLOADS);
    } else {
      setFileType(FILETYPE_ALL);
    }
  }, [match.path]);

  // Hide the "copied" notice after a moment
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(null), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  const filteredDownloads = searchFiles(filterFiles(downloads, fileType), search);

  return (
    <div className="page">
      <header className="page-header">
        <h1>Downloads</h1>
        <p className="lead">
          Slides for each session plus free books and further reading.
        </p>
      </header>

      <div className="toolbar">
        <nav className="segmented" aria-label="Filter downloads">
          {FILTERS.map((filter) => (
            <Link
              key={filter.label}
              to={filter.to}
              className={`segmented__item${fileType === filter.type ? " is-active" : ""}`}
              aria-current={fileType === filter.type ? "page" : undefined}
            >
              {filter.label}
            </Link>
          ))}
        </nav>
        <label className="search">
          <span className="visually-hidden">Search downloads</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="search__icon">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search titles, authors, topics"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        {filteredDownloads.length} {filteredDownloads.length === 1 ? "file" : "files"}
      </p>

      {filteredDownloads.length === 0 ? (
        <div className="empty-state">
          <h2>No files match</h2>
          <p>Try a different search or filter.</p>
        </div>
      ) : (
        <ul className="download-list">
          {filteredDownloads.map((item) => (
            <li className="download-card" key={item.short}>
              <div className="download-card__body">
                <span className={`tag ${isSlide(item) ? "tag--slides" : "tag--book"}`}>
                  {isSlide(item) ? "Slides" : "Book"}
                </span>
                <h2 className="download-card__title">{displayTitle(item)}</h2>
                {item.author && <p className="download-card__author">{item.author}</p>}
                {item.description && (
                  <p className="download-card__desc">{item.description}</p>
                )}
              </div>
              <div className="download-card__actions">
                <button type="button" className="btn btn--primary btn--sm" onClick={() => downloadFile(item.file)}>
                  {item.file_pptx ? "PDF" : "Download"}
                </button>
                {item.file_pptx && (
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => downloadFile(item.file_pptx)}>
                    PowerPoint
                  </button>
                )}
                <CopyToClipboard text={makeShortLink(item)} onCopy={() => setCopied(item.short)}>
                  <button type="button" className="btn btn--ghost btn--sm">
                    {copied === item.short ? "Copied" : "Copy link"}
                  </button>
                </CopyToClipboard>
              </div>
            </li>
          ))}
        </ul>
      )}

      {copied && (
        <div className="toast" role="status">
          Link copied to the clipboard
        </div>
      )}
    </div>
  );
};

export default Downloads;
