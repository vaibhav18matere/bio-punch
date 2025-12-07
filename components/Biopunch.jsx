"use client";

const HINDI_SPECIFICATIONS = [
  { id: "(i)", parameter: "साइटोकाइनिन", value: "0.02% w/v न्यूनतम" },
  { id: "(ii)", parameter: "pH (10% घोल)", value: "6.5 ± 0.5" },
  { id: "(iii)", parameter: "ऑर्गेनिक कार्बन", value: "0.911% w/v न्यूनतम" },
  { id: "(iv)", parameter: "विशिष्ट गुरुत्व", value: "1.01 ± 0.02" },
  { id: "(v)", parameter: "विलेयता", value: "100%" },
  { id: "(vi)", parameter: "कुल घुलनशील ठोस पदार्थ", value: "0.151% w/v न्यूनतम" },
];

const ENGLISH_SPECIFICATIONS = [
  { id: "(i)", parameter: "Cytokinin", value: "0.02% w/v min" },
  { id: "(ii)", parameter: "pH (10% Solution)", value: "6.5 ± 0.5" },
  { id: "(iii)", parameter: "Organic carbon", value: "0.911% w/v min" },
  { id: "(iv)", parameter: "Specific gravity", value: "1.01 ± 0.02" },
  { id: "(v)", parameter: "Solubility", value: "100%" },
  { id: "(vi)", parameter: "Total dissolved solids", value: "0.151% w/v min" },
];

const SpecificationsList = ({ title, data }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
        {title}
      </h2>
      <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
        {data.map((item) => (
          <li key={item.id}>
            {item.id} {item.parameter}: {item.value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default function BiostimulantInfo() {
  return (
    <div className="min-h-screen from-green-50 via-white to-blue-50 py-6 sm:py-8 md:py-12 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hindi Section */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center border-b-2 border-green-600 pb-3 sm:pb-4">
            जैवउत्तेजक जानकारी
          </h1>

          <div className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">
                  राजपत्र अधिसूचना संख्या और दिनांक:
                </span>{" "}
                <span className="block sm:inline">S.O. 3741 (E) दिनांक 13-08-2025</span>
              </p>
            </div>

            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">जैवउत्तेजक का शीर्षक:</span>{" "}
                <span className="block sm:inline">
                  (6) बायोस्टिमुलेंट साइटोकाइनिन 0.2% (लिक्विड)
                </span>
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                संरचना:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li>(i) साइटोकाइनिन (स्रोत: Zea mays कर्नेल): 0.02% w/v न्यूनतम</li>
                <li>(ii) पोटैशियम सोर्बेट: 0.001% w/v न्यूनतम</li>
                <li>(iii) डीमिनरलाइज्ड एक्वा, वजन प्रतिशत: QS</li>
                <li>(iv) कुल (प्रतिशत): 100</li>
              </ul>
            </div>

            <SpecificationsList title="विशेष विवरण:" data={HINDI_SPECIFICATIONS} />

            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) फ़सल का नाम:</span> शिमला मिर्च (Capsicum)
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) मात्रा / खुराक:</span> 750 ml/ha पर तीन
                पर्णीय छिड़काव
              </p>
            </div>
          </div>
        </div>

        {/* English Section */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center border-b-2 border-blue-600 pb-3 sm:pb-4">
            Biostimulant Information
          </h1>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">
                  Gazette Notification number and Date:
                </span>{" "}
                <span className="block sm:inline">S.O. 3741 (E) Dated 13-08-2025</span>
              </p>
            </div>

            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">Title of Biostimulant:</span>{" "}
                <span className="block sm:inline">(6) Cytokinin 0.2% (Liquid)</span>
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Composition:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li>(i) Cytokinin (Source: Zea mays kernel): 0.02% w/v min</li>
                <li>(ii) Potassium sorbate: 0.001% w/v min</li>
                <li>(iii) Demineralized aqua per cent. by weight: QS</li>
                <li>(iv) Total (per cent): 100</li>
              </ul>
            </div>

            <SpecificationsList title="Specifications:" data={ENGLISH_SPECIFICATIONS} />

            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) Name of crop:</span> Capsicum
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) Dose:</span> Three foliar applications at
                750 ml/ha
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
