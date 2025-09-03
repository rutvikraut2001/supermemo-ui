//
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Upload, FileText, Edit3 } from "lucide-react";
import React from "react";

interface Card {
  id: number;
  question: string;
  answer: string;
  difficulty: string;
}

export default function CreateCard() {
  const [user, setUser] = useState<{ email: string | null } | null>(null);
  const [creationMode, setCreationMode] = useState<"form" | "upload">("form");

  // Form mode states
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [selectedDeck, setSelectedDeck] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [tags, setTags] = useState("");

  // Upload mode states
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [deckName, setDeckName] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [previewCards, setPreviewCards] = useState<Card[]>([]);

  const router = useRouter();

  useEffect(() => {
    document.title = "Create Card - Super-Memo";
    if (typeof window !== "undefined") {
      const isLoggedIn = sessionStorage.getItem("isLoggedIn");
      if (!isLoggedIn) {
        router.push("/");
        return;
      }
      setUser({ email: sessionStorage.getItem("userEmail") });
    }
  }, [router]);

  const decks = [
    { id: 1, name: "Spanish Vocabulary" },
    { id: 2, name: "Programming Concepts" },
    { id: 3, name: "History Facts" },
    { id: 4, name: "Medical Terms" },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Card created successfully!");
    // Reset form
    setQuestion("");
    setAnswer("");
    setTags("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "text/plain") {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setFileContent(content);
        parseFileContent(content);
      };
      reader.readAsText(file);
    } else {
      alert("Please upload a .txt file");
    }
  };

  const parseFileContent = (content: string) => {
    // Parse the file content assuming format: Question|Answer|Difficulty (one per line)
    const lines = content.split("\n").filter((line) => line.trim());
    const cards: Card[] = lines
      .map((line, index) => {
        const parts = line.split("|");
        if (parts.length >= 2) {
          return {
            id: index + 1,
            question: parts[0].trim(),
            answer: parts[1].trim(),
            difficulty: parts[2] ? parts[2].trim() : "Medium",
          };
        }
        return null;
      })
      .filter((card): card is Card => card !== null);

    setPreviewCards(cards);
  };

  const handleFileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile || !deckName.trim()) {
      alert("Please provide a deck name and upload a file");
      return;
    }
    if (previewCards.length === 0) {
      alert("No valid cards found in the file. Please check the format.");
      return;
    }

    alert(
      `Successfully created ${previewCards.length} cards in deck "${deckName}"!`
    );
    // Reset upload form
    setUploadedFile(null);
    setDeckName("");
    setFileContent("");
    setPreviewCards([]);
    // Reset file input
    const fileInput = document.getElementById(
      "file-upload"
    ) as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="container" style={{ paddingTop: "24px" }}>
      <div
        style={{
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <button
          onClick={() => router.back()}
          style={{
            background: "none",
            border: "none",
            color: "#666",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ color: "#333", marginBottom: "8px" }}>
            Create New Card
          </h1>
          <p style={{ color: "#666" }}>Add flashcards to your collection</p>
        </div>
      </div>

      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Mode Toggle */}
        <div className="card" style={{ marginBottom: "24px" }}>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ color: "#333", marginBottom: "16px" }}>
              Choose Creation Method
            </h3>
            <div
              style={{ display: "flex", gap: "16px", justifyContent: "center" }}
            >
              <button
                onClick={() => setCreationMode("form")}
                className={`btn ${
                  creationMode === "form" ? "btn-primary" : "btn-secondary"
                }`}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Edit3 size={16} />
                Manual Form
              </button>
              <button
                onClick={() => setCreationMode("upload")}
                className={`btn ${
                  creationMode === "upload" ? "btn-primary" : "btn-secondary"
                }`}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Upload size={16} />
                File Upload
              </button>
            </div>
          </div>
        </div>

        {/* Form Mode */}
        {creationMode === "form" && (
          <form onSubmit={handleFormSubmit}>
            <div className="card">
              <h3
                style={{
                  color: "#333",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Edit3 size={20} />
                Manual Card Creation
              </h3>

              <div className="form-group">
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                  }}
                >
                  Select Deck
                </label>
                <select
                  className="form-control"
                  value={selectedDeck}
                  onChange={(e) => setSelectedDeck(e.target.value)}
                  required
                >
                  <option value="">Choose a deck...</option>
                  {decks.map((deck) => (
                    <option key={deck.id} value={deck.id}>
                      {deck.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                  }}
                >
                  Question
                </label>
                <textarea
                  className="form-control"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Enter your question..."
                  rows={3}
                  required
                />
              </div>

              <div className="form-group">
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                  }}
                >
                  Answer
                </label>
                <textarea
                  className="form-control"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Enter the answer..."
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "500",
                    }}
                  >
                    Difficulty
                  </label>
                  <select
                    className="form-control"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <div className="form-group">
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "500",
                    }}
                  >
                    Tags (optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g., vocabulary, grammar"
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  <Save size={16} style={{ marginRight: "8px" }} />
                  Save Card
                </button>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Upload Mode */}
        {creationMode === "upload" && (
          <form onSubmit={handleFileSubmit}>
            <div className="card">
              <h3
                style={{
                  color: "#333",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Upload size={20} />
                Bulk Upload from File
              </h3>

              <div className="form-group">
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                  }}
                >
                  Deck Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={deckName}
                  onChange={(e) => setDeckName(e.target.value)}
                  placeholder="Enter name for the new deck..."
                  required
                />
              </div>

              <div className="form-group">
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                  }}
                >
                  Upload File (.txt)
                </label>
                <div
                  style={{
                    border: "2px dashed #ddd",
                    borderRadius: "8px",
                    padding: "32px",
                    textAlign: "center",
                    background: "#fafafa",
                  }}
                >
                  <FileText
                    size={48}
                    color="#999"
                    style={{ marginBottom: "16px" }}
                  />
                  <input
                    id="file-upload"
                    type="file"
                    accept=".txt"
                    onChange={handleFileUpload}
                    style={{ marginBottom: "16px" }}
                  />
                  <div style={{ color: "#666", fontSize: "14px" }}>
                    <p style={{ marginBottom: "8px" }}>
                      Select a .txt file with your cards
                    </p>
                    <p style={{ fontSize: "12px", color: "#999" }}>
                      Format: Question|Answer|Difficulty (one card per line)
                      <br />
                      Example: What is 2+2?|4|Easy
                    </p>
                  </div>
                </div>
              </div>

              {uploadedFile && (
                <div
                  style={{
                    background: "#f8f9fa",
                    border: "1px solid #dee2e6",
                    borderRadius: "6px",
                    padding: "16px",
                    marginBottom: "16px",
                  }}
                >
                  <p
                    style={{
                      color: "#333",
                      marginBottom: "8px",
                      fontWeight: "500",
                    }}
                  >
                    📄 {uploadedFile.name}
                  </p>
                  <p style={{ color: "#666", fontSize: "14px" }}>
                    File size: {(uploadedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              )}

              {/* Cards Preview */}
              {previewCards.length > 0 && (
                <div className="form-group">
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "500",
                    }}
                  >
                    Preview ({previewCards.length} cards found)
                  </label>
                  <div
                    style={{
                      maxHeight: "300px",
                      overflowY: "auto",
                      border: "1px solid #ddd",
                      borderRadius: "6px",
                      background: "#fff",
                    }}
                  >
                    {previewCards.slice(0, 5).map((card, index) => (
                      <div
                        key={index}
                        style={{
                          padding: "12px",
                          borderBottom: index < 4 ? "1px solid #eee" : "none",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "start",
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <p
                              style={{
                                color: "#333",
                                fontWeight: "500",
                                marginBottom: "4px",
                              }}
                            >
                              Q: {card.question}
                            </p>
                            <p
                              style={{
                                color: "#666",
                                fontSize: "14px",
                                marginBottom: "4px",
                              }}
                            >
                              A: {card.answer}
                            </p>
                          </div>
                          <span
                            style={{
                              background:
                                card.difficulty === "Easy"
                                  ? "#e8f5e8"
                                  : card.difficulty === "Medium"
                                  ? "#fff3cd"
                                  : "#f8d7da",
                              color:
                                card.difficulty === "Easy"
                                  ? "#155724"
                                  : card.difficulty === "Medium"
                                  ? "#856404"
                                  : "#721c24",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontSize: "11px",
                              fontWeight: "500",
                            }}
                          >
                            {card.difficulty}
                          </span>
                        </div>
                      </div>
                    ))}
                    {previewCards.length > 5 && (
                      <div
                        style={{
                          padding: "12px",
                          textAlign: "center",
                          color: "#666",
                          fontSize: "14px",
                          background: "#f8f9fa",
                        }}
                      >
                        ... and {previewCards.length - 5} more cards
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  disabled={
                    !uploadedFile ||
                    !deckName.trim() ||
                    previewCards.length === 0
                  }
                >
                  <Save size={16} style={{ marginRight: "8px" }} />
                  Create {previewCards.length} Cards
                </button>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Instructions */}
        <div
          className="card"
          style={{ background: "#f8f9fa", border: "1px solid #dee2e6" }}
        >
          <h4 style={{ color: "#333", marginBottom: "12px" }}>
            📝 Instructions
          </h4>
          <div style={{ color: "#666", fontSize: "14px" }}>
            <p style={{ marginBottom: "8px" }}>
              <strong>Manual Form:</strong> Create cards one by one using the
              form above.
            </p>
            <p style={{ marginBottom: "8px" }}>
              <strong>File Upload:</strong> Upload a .txt file with multiple
              cards at once.
            </p>
            <p style={{ marginBottom: "8px" }}>
              <strong>File Format:</strong> Each line should contain:
              Question|Answer|Difficulty
            </p>
            <p style={{ color: "#999", fontSize: "12px" }}>
              Example file content:
              <br />
              What is the capital of France?|Paris|Easy
              <br />
              How do you say hello in Spanish?|Hola|Easy
              <br />
              What is 15 x 12?|180|Medium
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
