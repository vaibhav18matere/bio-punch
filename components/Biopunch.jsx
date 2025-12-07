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

const SpecificationCard = ({ id, parameter, value, accentColor = "green" }) => {
  const bgColor = accentColor === "green" ? "bg-green-50" : "bg-blue-50";
  const borderColor = accentColor === "green" ? "border-green-300" : "border-blue-300";
  const idBgColor = accentColor === "green" ? "bg-green-700" : "bg-blue-700";

  return (
    <div className={`${bgColor} ${borderColor} border-2 rounded-xl p-4 sm:p-5 shadow-sm`}>
      <div className="flex items-start gap-3 sm:gap-4">
        <span className={`${idBgColor} text-white text-sm sm:text-base font-bold px-3 py-2 rounded-lg shrink-0 tracking-wide`}>
          {id}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 font-bold text-lg sm:text-xl break-words tracking-tight leading-snug">{parameter}</p>
          <p className="text-gray-600 font-semibold text-base sm:text-lg mt-2 break-words tabular-nums">{value}</p>
        </div>
      </div>
    </div>
  );
};

const SpecificationTable = ({ data, accentColor = "green", headers }) => {
  const headerBgColor = accentColor === "green" ? "bg-green-700" : "bg-blue-700";
  const rowHoverColor = accentColor === "green" ? "hover:bg-green-50" : "hover:bg-blue-50";
  const borderColor = accentColor === "green" ? "border-green-200" : "border-blue-200";

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 rounded-xl shadow-md">
      <div className="inline-block min-w-full align-middle px-4 sm:px-0">
        <table className={`min-w-full border-collapse border-2 ${borderColor} text-base sm:text-lg rounded-xl overflow-hidden`}>
          <thead>
            <tr className={headerBgColor}>
              <th className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 text-left text-white font-bold whitespace-nowrap tracking-wide uppercase text-sm sm:text-base`}>{headers.id}</th>
              <th className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 text-left text-white font-bold tracking-wide uppercase text-sm sm:text-base`}>{headers.parameter}</th>
              <th className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 text-left text-white font-bold tracking-wide uppercase text-sm sm:text-base`}>{headers.value}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={item.id} className={`${index % 2 === 1 ? "bg-gray-50" : "bg-white"} ${rowHoverColor} transition-colors duration-150`}>
                <td className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 whitespace-nowrap text-gray-800 font-bold text-base sm:text-lg`}>{item.id}</td>
                <td className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 text-gray-900 font-semibold text-base sm:text-lg tracking-tight`}>{item.parameter}</td>
                <td className={`border ${borderColor} px-4 sm:px-6 py-4 sm:py-5 text-gray-700 font-medium text-base sm:text-lg tabular-nums`}>{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SpecificationsSection = ({ title, data, accentColor, headers }) => {
  return (
    <div>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">{title}</h2>
      
      {/* Mobile: Card Layout */}
      <div className="grid gap-3 sm:hidden">
        {data.map((item) => (
          <SpecificationCard
            key={item.id}
            id={item.id}
            parameter={item.parameter}
            value={item.value}
            accentColor={accentColor}
          />
        ))}
      </div>

      {/* Desktop: Table Layout */}
      <div className="hidden sm:block">
        <SpecificationTable data={data} accentColor={accentColor} headers={headers} />
      </div>
    </div>
  );
};

export default function BiostimulantInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-6 sm:py-8 md:py-12 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hindi Section */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center border-b-2 border-green-600 pb-3 sm:pb-4">
            जैवउत्तेजक जानकारी
          </h1>
          
          <div className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">राजपत्र अधिसूचना संख्या और दिनांक:</span>{" "}
                <span className="block sm:inline">S.O. 3741 (E) दिनांक 13-08-2025</span>
              </p>
            </div>
            
            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">जैवउत्तेजक का शीर्षक:</span>{" "}
                <span className="block sm:inline">(6) बायोस्टिमुलेंट साइटोकाइनिन 0.2% (लिक्विड)</span>
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">संरचना:</h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li className="break-words">(i) साइटोकाइनिन (स्रोत: Zea mays कर्नेल): 0.02% w/v न्यूनतम</li>
                <li className="break-words">(ii) पोटैशियम सोर्बेट: 0.001% w/v न्यूनतम</li>
                <li className="break-words">(iii) डीमिनरलाइज्ड एक्वा, वजन प्रतिशत: QS</li>
                <li className="break-words">(iv) कुल (प्रतिशत): 100</li>
              </ul>
            </div>
            
            <SpecificationsSection
              title="विशेष विवरण"
              data={HINDI_SPECIFICATIONS}
              accentColor="green"
              headers={{ id: "क्र. सं.", parameter: "पैरामीटर", value: "मान" }}
            />
            
            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) फ़सल का नाम:</span> शिमला मिर्च (Capsicum)
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) मात्रा / खुराक:</span> 750 ml/ha पर तीन पर्णीय छिड़काव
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
                <span className="font-semibold block sm:inline">Gazette Notification number and Date:</span>{" "}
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
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Composition:</h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li className="break-words">(i) Cytokinin (Source: Zea mays kernel): 0.02% w/v min</li>
                <li className="break-words">(ii) Potassium sorbate: 0.001% w/v min</li>
                <li className="break-words">(iii) Demineralized aqua per cent. by weight: QS</li>
                <li className="break-words">(iv) Total (per cent): 100</li>
              </ul>
            </div>
            
            <SpecificationsSection
              title="Specifications"
              data={ENGLISH_SPECIFICATIONS}
              accentColor="blue"
              headers={{ id: "S. No.", parameter: "Parameters", value: "Value" }}
            />
            
            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) Name of crop:</span> Capsicum
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) Dose:</span> Three foliar applications at 750 ml/ha
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
