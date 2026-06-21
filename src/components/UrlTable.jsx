import api from "../api/axios";

function UrlTable({ urls, refreshUrls }) {

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/url/${id}`);
      refreshUrls();
    } catch (error) {
      alert("Failed to delete URL");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-xl overflow-x-auto">

      <h2 className="text-xl font-bold text-white mb-4">
        Your Links 🔗
      </h2>

      <table className="w-full text-white">

        <thead>
          <tr className="border-b border-white/20 text-left">
            <th className="p-3">Original URL</th>
            <th className="p-3">Short Link</th>
            <th className="p-3">Clicks</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>

          {urls.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-6 text-gray-400">
                No URLs created yet 🚀
              </td>
            </tr>
          ) : (

            urls.map((url) => (
              <tr key={url.id} className="border-b border-white/10 hover:bg-white/5 transition">

                {/* Original URL */}
                <td className="p-3 text-gray-300 max-w-xs truncate">
                  {url.originalUrl}
                </td>

                {/* Short URL */}
                <td className="p-3">
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 font-medium"
                  >
                    {url.shortCode}
                  </a>
                </td>

                {/* Clicks */}
                <td className="p-3 font-semibold">
                  {url.clickCount}
                </td>

                {/* Actions */}
                <td className="p-3 flex gap-2">

                  <button
                    onClick={() => copyToClipboard(url.shortUrl)}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm"
                  >
                    Copy
                  </button>

                  <button
                    onClick={() => handleDelete(url.id)}
                    className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default UrlTable;