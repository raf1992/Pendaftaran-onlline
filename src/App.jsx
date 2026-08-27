import { useState } from "react";
import "./index.css";

const pesertaAwal = [
  {
    id: 1,
    nama: "Rafarel",
    email: "rafarel@gmail.com",
  },
];

function App() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [peserta, setPeserta] = useState(pesertaAwal);
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState({ success: false, text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nama.trim() || !email.trim()) {
      setMessage({ success: false, text: "Nama dan Email wajib diisi!" });
      return;
    }

    if (!email.includes("@")) {
      setMessage({ success: false, text: "Format email tidak valid!" });
      return;
    }

    setIsPending(true);
    setMessage({ success: false, text: "" });

    // simulasi delay server
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const pesertaBaru = { id: Date.now(), nama, email };
    setPeserta((prev) => [...prev, pesertaBaru]);

    setMessage({ success: true, text: `Pendaftaran ${nama} berhasil!` });
    setNama("");
    setEmail("");
    setIsPending(false);
  };

  return (
    <div className="container">
      <h1>Formulir Pendaftaran Online</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama</label>
          <input
            type="text"
            name="nama"
            placeholder="Masukkan nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? "Mendaftarkan..." : "Daftar"}
        </button>

        {isPending && <p className="loading">Sedang memproses pendaftaran...</p>}

        {message.text && (
          <p className={message.success ? "success" : "error"}>
            {message.text}
          </p>
        )}
      </form>

      <hr />

      <h2>Daftar Peserta</h2>

      <ul>
        {peserta.map((item) => (
          <li key={item.id}>
            <strong>{item.nama}</strong>
            <br />
            {item.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App; 