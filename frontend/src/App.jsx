import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [mahasiswa, setMahasiswa] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/mahasiswa")
      .then((res) => setMahasiswa(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          📚 Daftar Mahasiswa
        </h1>
        <div className="bg-white shadow-lg rounded-lg p-6">
          {mahasiswa.length > 0 ? (
            <ul className="space-y-4">
              {mahasiswa.map((m) => (
                <li
                  key={m._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {m.name}
                  </h2>
                  <p className="text-gray-600">
                    Jurusan: <span className="font-medium">{m.jurusan}</span>
                  </p>
                  <p className="text-gray-600">
                    Angkatan: <span className="font-medium">{m.angkatan}</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500">
              Tidak ada data mahasiswa
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
