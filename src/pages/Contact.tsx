import { useState, type SubmitEvent } from "react";

const sendMessage = (name: string): Promise<void> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name.toLowerCase() === "fail") reject(new Error("Server error"));
      else resolve();
    }, 1500);
  });

type Status = "idle" | "sending" | "sent" | "error";

const Contact = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "sending") return;

    const trimmedName = name.trim();

    if (!trimmedName) {
      setStatus("error");
      setError("Name is required");
      return;
    }

    setError("");
    setStatus("sending");

    try {
      await sendMessage(trimmedName);
      setName("");
      setStatus("sent");
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        name="name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (error) setError("");
          if (status !== "sending") setStatus("idle");
        }}
      />
      {error && <p>{error}</p>}
      {status === "sent" && <p>Message sent.</p>}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
};

export default Contact;
