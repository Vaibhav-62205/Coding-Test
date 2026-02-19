import React, { useState, useEffect } from "react";
import StarField from "./components/StarField";
import Header from "./components/Header";
import CharacterCard from "./components/CharacterCard";
import CharacterModal from "./components/CharacterModal";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import ErrorState from "./components/ErrorState";
import { useCharacters } from "./hooks/useCharacters";
import { useTheme } from "./hooks/useTheme";

const ITEMS_PER_PAGE = 10;

function getPageFromURL() {
  const match = window.location.pathname.match(/\/page-(\d+)/);
  const page = match ? parseInt(match[1]) : 1;
  return page >= 1 ? page : 1;
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [currentPage, setCurrentPage] = useState(getPageFromURL);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const { data, loading, error, refetch } = useCharacters(currentPage);

  const totalPages = data ? Math.ceil(data.count / ITEMS_PER_PAGE) : 0;

  useEffect(() => {
    const onPop = () => setCurrentPage(getPageFromURL());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const newPath = `/page-${currentPage}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState({ page: currentPage }, "", newPath);
    }
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "var(--bg-primary)" }}
    >
      <StarField active={theme === "dark"} />

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, var(--gold), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #3b82f6, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Header theme={theme} onToggleTheme={toggle} />

        <main className="flex-1 px-6 pb-6 max-w-7xl mx-auto w-full">
          <div className="text-center py-10 mb-2">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-xs mb-4"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {data ? `${data.count} Characters Indexed` : "Loading…"}
            </div>
            <h2
              className="font-display text-5xl sm:text-7xl tracking-wider leading-none mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              <span className="shimmer-text">STAR WARS</span>
            </h2>
            <p
              className="font-body text-base max-w-md mx-auto"
              style={{ color: "var(--text-muted)" }}
            >
              Explore the beings who shaped the galaxy from Jedi Knights to
              bounty hunters, from senators to smugglers.
            </p>

            {totalPages > 0 && !loading && (
              <div
                className="inline-flex items-center gap-2 mt-5 px-4 py-1.5 rounded-full font-mono text-xs"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--gold)",
                }}
              >
                Page {currentPage} of {totalPages}
              </div>
            )}
          </div>

          {loading && <Loader />}
          {error && !loading && (
            <ErrorState message={error} onRetry={refetch} />
          )}

          {!loading && !error && data && (
            <div className="page-enter">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {data.results.map((character, index) => (
                  <CharacterCard
                    key={character.url}
                    character={character}
                    index={index}
                    onClick={setSelectedCharacter}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </main>

        <footer
          className="relative z-10 text-center py-4 px-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Data sourced from{" "}
            <a
              href="https://swapi.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-500 transition-colors"
              style={{ color: "var(--gold)" }}
            >
              swapi.dev
            </a>{" "}
            · Design and Devloped by Vaibhav
          </p>
        </footer>
      </div>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}
