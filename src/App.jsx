import React, { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  Lock,
  Users,
  Award,
  AlertCircle,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Building2,
  Sparkles,
} from "lucide-react";

const KADROLAR = [
  { id: "K001", birim: "İçişleri Bakanlığı Merkez Teşkilatı", kadro: "Uzman Yardımcısı", il: "Ankara", kontenjan: 15 },
  { id: "K002", birim: "İçişleri Bakanlığı Merkez Teşkilatı", kadro: "VHKİ", il: "Ankara", kontenjan: 12 },
  { id: "K003", birim: "Göç İdaresi Başkanlığı", kadro: "Göç Uzman Yardımcısı", il: "Ankara", kontenjan: 20 },
  { id: "K004", birim: "Göç İdaresi Başkanlığı", kadro: "İl Göç Uzman Yardımcısı", il: "İstanbul", kontenjan: 18 },
  { id: "K005", birim: "Göç İdaresi Başkanlığı", kadro: "İl Göç Uzman Yardımcısı", il: "İzmir", kontenjan: 10 },
  { id: "K006", birim: "Göç İdaresi Başkanlığı", kadro: "İl Göç Uzman Yardımcısı", il: "Antalya", kontenjan: 12 },
  { id: "K007", birim: "Göç İdaresi Başkanlığı", kadro: "İl Göç Uzman Yardımcısı", il: "Gaziantep", kontenjan: 14 },
  { id: "K008", birim: "Göç İdaresi Başkanlığı", kadro: "İl Göç Uzman Yardımcısı", il: "Mersin", kontenjan: 10 },
  { id: "K009", birim: "AFAD", kadro: "AFAD Uzman Yardımcısı", il: "Ankara", kontenjan: 15 },
  { id: "K010", birim: "AFAD", kadro: "Arama ve Kurtarma Teknisyeni", il: "İstanbul", kontenjan: 16 },
  { id: "K011", birim: "AFAD", kadro: "Arama ve Kurtarma Teknisyeni", il: "İzmir", kontenjan: 10 },
  { id: "K012", birim: "AFAD", kadro: "Arama ve Kurtarma Teknisyeni", il: "Hatay", kontenjan: 14 },
  { id: "K013", birim: "AFAD", kadro: "Arama ve Kurtarma Teknisyeni", il: "Kahramanmaraş", kontenjan: 12 },
  { id: "K014", birim: "AFAD", kadro: "Mühendis", il: "Ankara", kontenjan: 8 },
  { id: "K015", birim: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", kadro: "Nüfus ve Vatandaşlık Uzman Yardımcısı", il: "Ankara", kontenjan: 10 },
  { id: "K016", birim: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", kadro: "VHKİ", il: "İstanbul", kontenjan: 12 },
  { id: "K017", birim: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", kadro: "VHKİ", il: "Bursa", kontenjan: 8 },
  { id: "K018", birim: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", kadro: "VHKİ", il: "Adana", kontenjan: 8 },
  { id: "K019", birim: "İller İdaresi Genel Müdürlüğü", kadro: "Kaymakam Adayı", il: "Ankara", kontenjan: 25 },
  { id: "K020", birim: "Sivil Toplumla İlişkiler Genel Müdürlüğü", kadro: "İl Planlama Uzman Yardımcısı", il: "Ankara", kontenjan: 10 },
  { id: "K021", birim: "Emniyet Genel Müdürlüğü", kadro: "Sivil Memur (Büro Personeli)", il: "Ankara", kontenjan: 15 },
  { id: "K022", birim: "Emniyet Genel Müdürlüğü", kadro: "Sivil Memur (Büro Personeli)", il: "İstanbul", kontenjan: 20 },
  { id: "K023", birim: "Emniyet Genel Müdürlüğü", kadro: "Teknisyen", il: "İzmir", kontenjan: 8 },
  { id: "K024", birim: "Jandarma Genel Komutanlığı", kadro: "Sivil Memur", il: "Ankara", kontenjan: 12 },
  { id: "K025", birim: "Sahil Güvenlik Komutanlığı", kadro: "Sivil Memur", il: "İzmir", kontenjan: 6 },
];

const ORNEK_ADAYLAR = [
  {
    id: "ADAY-1",
    adSoyad: "Ahmet Yılmaz",
    puan: 88.45,
    siraNo: 1,
    tercihler: ["K001", "K003", "K019", "K009", "K015"],
  },
  {
    id: "ADAY-2",
    adSoyad: "Elif Kaya",
    puan: 88.45,
    siraNo: 2,
    tercihler: ["K001", "K004", "K003", "K022"],
  },
  {
    id: "ADAY-3",
    adSoyad: "Mehmet Demir",
    puan: 86.12,
    siraNo: 3,
    tercihler: ["K003", "K004", "K009", "K010"],
  },
  {
    id: "ADAY-4",
    adSoyad: "Zeynep Çelik",
    puan: 84.9,
    siraNo: 4,
    tercihler: ["K004", "K005", "K006", "K016"],
  },
  {
    id: "ADAY-5",
    adSoyad: "Caner Özkan",
    puan: 82.3,
    siraNo: 5,
    tercihler: ["K009", "K010", "K011", "K012"],
  },
  {
    id: "ADAY-6",
    adSoyad: "Selin Arslan",
    puan: 80.75,
    siraNo: 6,
    tercihler: ["K002", "K016", "K017", "K018"],
  },
];

function simulasyonCalistir(adaylar, mod) {
  const carpan = mod === "sozlu" ? 4 : 1;

  // Eşit puanda üst sıradaki (daha düşük siraNo) önce gelir
  const siraliAdaylar = [...adaylar].sort((a, b) => {
    if (b.puan !== a.puan) return b.puan - a.puan;
    return a.siraNo - b.siraNo;
  });

  const kapasiteler = {};
  const yerlesenler = {}; // kadroId -> [{ ...aday, tercihSirasi }]
  const adaySonuc = {}; // adayId -> { yerlestiMi, kadroId, tercihSirasi }

  KADROLAR.forEach((k) => {
    kapasiteler[k.id] = k.kontenjan * carpan;
    yerlesenler[k.id] = [];
  });

  siraliAdaylar.forEach((aday) => {
    let yerlesti = false;
    for (let i = 0; i < aday.tercihler.length; i++) {
      const kId = aday.tercihler[i];
      if (kapasiteler[kId] > 0) {
        kapasiteler[kId] -= 1;
        yerlesenler[kId].push({
          ...aday,
          tercihSirasi: i + 1,
        });
        adaySonuc[aday.id] = {
          yerlestiMi: true,
          kadroId: kId,
          tercihSirasi: i + 1,
        };
        yerlesti = true;
        break;
      }
    }
    if (!yerlesti) {
      adaySonuc[aday.id] = {
        yerlestiMi: false,
        kadroId: null,
        tercihSirasi: null,
      };
    }
  });

  const kadroSonuclari = KADROLAR.map((k) => {
    const kontenjanSayisi = k.kontenjan * carpan;
    const girenler = yerlesenler[k.id];
    const doluluk = girenler.length;
    const tabanPuan =
      doluluk === kontenjanSayisi && doluluk > 0
        ? girenler[doluluk - 1].puan
        : null;

    return {
      ...k,
      kontenjanSayisi,
      doluluk,
      tabanPuan,
      girenler,
    };
  });

  return { siraliAdaylar, kadroSonuclari, adaySonuc };
}

export default function App() {
  const [adaylar, setAdaylar] = useState(ORNEK_ADAYLAR);
  const [adSoyad, setAdSoyad] = useState("");
  const [puan, setPuan] = useState("");
  const [seciliTercihler, setSeciliTercihler] = useState([]);
  const [kadroArama, setKadroArama] = useState("");
  const [tabloArama, setTabloArama] = useState("");
  const [adaySorgu, setAdaySorgu] = useState("");
  const [mod, setMod] = useState("sozlu"); // "asil" | "sozlu"
  const [kilitliAdayId, setKilitliAdayId] = useState(null);
  const [hata, setHata] = useState("");
  const [basari, setBasari] = useState("");

  const filtrelenmisSecimKadro = useMemo(() => {
    const q = kadroArama.trim().toLowerCase();
    if (!q) return KADROLAR;
    return KADROLAR.filter(
      (k) =>
        k.id.toLowerCase().includes(q) ||
        k.birim.toLowerCase().includes(q) ||
        k.kadro.toLowerCase().includes(q) ||
        k.il.toLowerCase().includes(q)
    );
  }, [kadroArama]);

  const { siraliAdaylar, kadroSonuclari, adaySonuc } = useMemo(
    () => simulasyonCalistir(adaylar, mod),
    [adaylar, mod]
  );

  const filtrelenmisKadroSonuclari = useMemo(() => {
    const q = tabloArama.trim().toLowerCase();
    if (!q) return kadroSonuclari;
    return kadroSonuclari.filter(
      (k) =>
        k.id.toLowerCase().includes(q) ||
        k.birim.toLowerCase().includes(q) ||
        k.kadro.toLowerCase().includes(q) ||
        k.il.toLowerCase().includes(q)
    );
  }, [kadroSonuclari, tabloArama]);

  const bulunanAdaylar = useMemo(() => {
    const q = adaySorgu.trim().toLowerCase();
    if (!q) return [];
    return siraliAdaylar.filter((a) => a.adSoyad.toLowerCase().includes(q));
  }, [siraliAdaylar, adaySorgu]);

  function tercihEkle(kadroId) {
    setHata("");
    if (kilitliAdayId) {
      setHata("Bu oturumda kayıt kilidi aktif. Yeni kayıt için sıfırlama yapın.");
      return;
    }
    if (seciliTercihler.includes(kadroId)) {
      setHata("Bu kadro zaten tercih listenizde ekli.");
      return;
    }
    if (seciliTercihler.length >= 30) {
      setHata("En fazla 30 tercih ekleyebilirsiniz.");
      return;
    }
    setSeciliTercihler((prev) => [...prev, kadroId]);
  }

  function tercihSil(index) {
    if (kilitliAdayId) return;
    setSeciliTercihler((prev) => prev.filter((_, i) => i !== index));
  }

  function tercihTasi(index, yon) {
    if (kilitliAdayId) return;
    const hedef = index + yon;
    if (hedef < 0 || hedef >= seciliTercihler.length) return;
    setSeciliTercihler((prev) => {
      const kopya = [...prev];
      const temp = kopya[index];
      kopya[index] = kopya[hedef];
      kopya[hedef] = temp;
      return kopya;
    });
  }

  function kaydiTamamla(e) {
    e.preventDefault();
    setHata("");
    setBasari("");

    if (kilitliAdayId) {
      setHata("Her kullanıcı sisteme yalnızca 1 kez kayıt yapabilir.");
      return;
    }

    const temizAd = adSoyad.trim().replace(/\s+/g, " ");
    if (temizAd.length < 3) {
      setHata("Lütfen geçerli bir Ad Soyad girin.");
      return;
    }

    const mukerrer = adaylar.some(
      (a) => a.adSoyad.toLowerCase() === temizAd.toLowerCase()
    );
    if (mukerrer) {
      setHata(`"${temizAd}" adına zaten kayıt bulunuyor. Mükerrer kayıt engellendi.`);
      return;
    }

    const sayisalPuan = Number(String(puan).replace(",", "."));
    if (Number.isNaN(sayisalPuan) || sayisalPuan < 50 || sayisalPuan > 100) {
      setHata("Lütfen 50,00 ile 100,00 arasında geçerli bir KPSS puanı girin.");
      return;
    }

    if (seciliTercihler.length === 0) {
      setHata("Kaydı tamamlamak için en az 1 tercih ekleyin (en fazla 30).");
      return;
    }

    const yeniId = `ADAY-${Date.now()}`;
    const yeniAday = {
      id: yeniId,
      adSoyad: temizAd,
      puan: Number(sayisalPuan.toFixed(2)),
      siraNo: adaylar.length + 1,
      tercihler: seciliTercihler,
    };

    setAdaylar((prev) => [...prev, yeniAday]);
    setKilitliAdayId(yeniId);
    setAdaySorgu(temizAd);
    setBasari(
      `Kaydınız alındı ve simülasyon güncellendi! Eşit puanda üst sıradaki aday önceliklidir.`
    );
  }

  function testOturumunuSifirla() {
    setAdaylar(ORNEK_ADAYLAR);
    setKilitliAdayId(null);
    setAdSoyad("");
    setPuan("");
    setSeciliTercihler([]);
    setAdaySorgu("");
    setHata("");
    setBasari("Örnek aday listesi geri yüklendi ve kayıt kilidi kaldırıldı.");
  }

  const toplamKontenjan = KADROLAR.reduce(
    (acc, k) => acc + k.kontenjan * (mod === "sozlu" ? 4 : 1),
    0
  );
  const toplamYerlesen = kadroSonuclari.reduce((acc, k) => acc + k.doluluk, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Üst Başlık */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full mb-2">
              <Building2 className="w-3.5 h-3.5" />
              İçişleri Bakanlığı Tercih Simülasyonu
            </div>
            <h1 className="text-xl md:text-2xl font-bold">
              Kadro ve Sözlü Sınav Taban Puan Simülasyonu
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              Tek seferlik kayıt kilidi, 30 tercih hakkı ve eşit puanda üst sıra önceliği ile anlık simülasyon
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMod("asil")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                mod === "asil"
                  ? "bg-emerald-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              Asıl Kadro (1x)
            </button>
            <button
              type="button"
              onClick={() => setMod("sozlu")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                mod === "sozlu"
                  ? "bg-amber-400 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              Sözlü Sınav (4x)
            </button>
            <button
              type="button"
              onClick={testOturumunuSifirla}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white transition"
              title="Test verilerini sıfırla"
            >
              <RotateCcw className="w-4 h-4" />
              Sıfırla
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Özet Kartlar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500 font-medium">Kayıtlı Aday</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              {adaylar.length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500 font-medium">
              Aktif Kapasite ({mod === "sozlu" ? "4 Katı" : "1 Katı"})
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              {toplamKontenjan}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500 font-medium">Yerleşen Aday</div>
            <div className="text-2xl font-bold text-emerald-700 mt-1">
              {toplamYerlesen}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-500 font-medium">Tercih Hakkı</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {seciliTercihler.length} / 30
            </div>
          </div>
        </div>

        {/* Uyarı / Bilgi Mesajları */}
        {hata && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl flex items-center gap-2 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{hata}</span>
          </div>
        )}
        {basari && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{basari}</span>
          </div>
        )}

        {/* Kayıt ve 30 Tercih Alanı */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sol: Aday Bilgileri ve Seçilen Tercihler */}
          <form
            onSubmit={kaydiTamamla}
            className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                1. Aday Kaydı & Tercih Listesi
              </h2>
              {kilitliAdayId && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                  <Lock className="w-3.5 h-3.5" />
                  Kayıt Kilitli
                </span>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Ad Soyad
              </label>
              <input
                type="text"
                value={adSoyad}
                onChange={(e) => setAdSoyad(e.target.value)}
                disabled={Boolean(kilitliAdayId)}
                placeholder="Örn: Ayşe Yıldız"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:bg-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                KPSS Puanı
              </label>
              <input
                type="number"
                step="0.01"
                min="50"
                max="100"
                value={puan}
                onChange={(e) => setPuan(e.target.value)}
                disabled={Boolean(kilitliAdayId)}
                placeholder="Örn: 85.40"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:bg-slate-100"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-600">
                  Tercih Sıralamam ({seciliTercihler.length}/30)
                </span>
                <span className="text-[11px] text-slate-400">
                  1. tercih en yüksek önceliktir
                </span>
              </div>

              {seciliTercihler.length === 0 ? (
                <div className="border border-dashed border-slate-300 rounded-lg p-4 text-center text-xs text-slate-500">
                  Sağdaki listeden en fazla 30 kadro ekleyin.
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                  {seciliTercihler.map((kId, idx) => {
                    const kadro = KADROLAR.find((item) => item.id === kId);
                    return (
                      <div
                        key={`${kId}-${idx}`}
                        className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-bold text-slate-900 bg-slate-200 w-6 h-6 rounded flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <div className="truncate">
                            <div className="font-semibold text-slate-800 truncate">
                              {kadro?.kadro} ({kadro?.il})
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {kadro?.birim}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => tercihTasi(idx, -1)}
                            disabled={Boolean(kilitliAdayId) || idx === 0}
                            className="p-1 hover:bg-slate-200 rounded disabled:opacity-30"
                            title="Yukarı taşı"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => tercihTasi(idx, 1)}
                            disabled={
                              Boolean(kilitliAdayId) ||
                              idx === seciliTercihler.length - 1
                            }
                            className="p-1 hover:bg-slate-200 rounded disabled:opacity-30"
                            title="Aşağı taşı"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => tercihSil(idx)}
                            disabled={Boolean(kilitliAdayId)}
                            className="p-1 text-rose-600 hover:bg-rose-100 rounded disabled:opacity-30"
                            title="Kaldır"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={Boolean(kilitliAdayId)}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {kilitliAdayId ? "Kaydınız Kilitlendi" : "Kaydı Tamamla ve Simüle Et"}
            </button>
          </form>

          {/* Sağ: Kadro Seçim Havuzu */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                2. Kadro Seçim Havuzu
              </h2>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={kadroArama}
                  onChange={(e) => setKadroArama(e.target.value)}
                  placeholder="Birim, kadro veya il ara..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-xl">
              {filtrelenmisSecimKadro.map((k) => {
                const seciliSira = seciliTercihler.indexOf(k.id);
                const kapasite = k.kontenjan * (mod === "sozlu" ? 4 : 1);
                return (
                  <div
                    key={k.id}
                    className="p-3 flex items-center justify-between gap-3 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {k.kadro} — <span className="text-blue-700">{k.il}</span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {k.birim} • Kontenjan: {kapasite} ({mod === "sozlu" ? "4x" : "1x"})
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => tercihEkle(k.id)}
                      disabled={
                        Boolean(kilitliAdayId) ||
                        seciliSira !== -1 ||
                        seciliTercihler.length >= 30
                      }
                      className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        seciliSira !== -1
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-900 text-white hover:bg-slate-700 disabled:bg-slate-200 disabled:text-slate-400"
                      }`}
                    >
                      {seciliSira !== -1 ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {seciliSira + 1}. Tercih
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Ekle
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Aday Durum Sorgulama */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                3. Aday Durum Sorgulama
              </h2>
              <p className="text-xs text-slate-500">
                İsim yazarak genel sıralamayı ve yerleştiği kadroyu görüntüleyin
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={adaySorgu}
                onChange={(e) => setAdaySorgu(e.target.value)}
                placeholder="Aday adı soyadı ara..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {adaySorgu.trim() !== "" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {bulunanAdaylar.length === 0 ? (
                <div className="text-sm text-slate-500 py-2">
                  Aramayla eşleşen aday bulunamadı.
                </div>
              ) : (
                bulunanAdaylar.map((aday) => {
                  const genelSira =
                    siraliAdaylar.findIndex((item) => item.id === aday.id) + 1;
                  const durum = adaySonuc[aday.id];
                  const yerlesenKadro = durum?.kadroId
                    ? KADROLAR.find((k) => k.id === durum.kadroId)
                    : null;

                  return (
                    <div
                      key={aday.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-bold text-slate-900">
                          #{genelSira} — {aday.adSoyad}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          KPSS Puanı: <strong>{aday.puan.toFixed(2)}</strong> •{" "}
                          {aday.tercihler.length} Tercih
                        </div>
                        <div className="text-xs mt-1.5">
                          {durum?.yerlestiMi && yerlesenKadro ? (
                            <span className="text-emerald-700 font-semibold">
                              Yerleşti: {yerlesenKadro.kadro} ({yerlesenKadro.il}) —{" "}
                              {durum.tercihSirasi}. Tercih
                            </span>
                          ) : (
                            <span className="text-amber-700 font-semibold">
                              Mevcut kontenjanlarda yerleşemedi
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Anlık Taban Puan Tablosu */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                4. Anlık Taban Puan Simülasyon Tablosu ({mod === "sozlu" ? "Sözlü 4x" : "Asıl 1x"})
              </h2>
              <p className="text-xs text-slate-500">
                Kontenjan tam dolduğunda son yerleşen adayın puanı taban puan olarak yansır
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tabloArama}
                onChange={(e) => setTabloArama(e.target.value)}
                placeholder="Tabloda filtrele..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 bg-slate-50">
                  <th className="py-3 px-3">Birim / Kadro</th>
                  <th className="py-3 px-3">İl</th>
                  <th className="py-3 px-3 text-center">Doluluk</th>
                  <th className="py-3 px-3 text-right">Taban Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtrelenmisKadroSonuclari.map((k) => (
                  <tr key={k.id} className="hover:bg-slate-50">
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-900">{k.kadro}</div>
                      <div className="text-xs text-slate-500">{k.birim}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-700">{k.il}</td>
                    <td className="py-3 px-3 text-center font-medium">
                      {k.doluluk} / {k.kontenjanSayisi}
                    </td>
                    <td className="py-3 px-3 text-right font-bold">
                      {k.tabanPuan !== null ? (
                        <span className="text-emerald-700">
                          {k.tabanPuan.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-slate-400">Kontenjan dolmadı</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
