"use client";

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
                <span className="block sm:inline">S.O. 2346 (E) दिनांक 26-05-2025</span>
              </p>
            </div>

            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">जैवउत्तेजक का शीर्षक: IQASAN-G</span>{" "}
                <span className="block sm:inline">
                  (7) ह्यूमिक एसिड 1.5% (ग्रेन्यूल्स)
                </span>
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                संरचना:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li>(i) ह्यूमिक एसिड (पोटैशियम ह्यूमेट के रूप में, लियोनार्डाइट खनिज स्रोत से प्राप्त): न्यूनतम 1.5% वजन के अनुसार</li>
                <li>(ii) बेंटोनाइट (वाहक के रूप में): अधिकतम 98.5% वजन के अनुसार</li>
                {/* <li>(iii) डीमिनरलाइज्ड एक्वा, वजन प्रतिशत: QS</li> */}
                <li>(iv) कुल (प्रतिशत): 100</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                विशेष विवरण:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li><span>(i)</span> <span>ह्यूमिक एसिड: न्यूनतम 1.5% वजन के अनुसार</span></li>
                <li><span>(ii)</span> <span>कुल ऑर्गेनिक कार्बन: न्यूनतम 1.32% वजन के अनुसार</span></li>
                <li><span>(iii)</span> <span>बल्क डेंसिटी: 1.0403 ± 0.03 g/cc</span></li>
                <li><span>(iv)</span> <span>ऑर्गेनिक मैटर: न्यूनतम 2.28% वजन के अनुसार</span></li>
                <li><span>(v)</span> <span>pH (10% जलीय घोल):</span> <span>6.0–8.0</span></li>
                <li><span>(vi)</span> <span>घुलनशीलता: न्यूनतम</span> <span>11% w/v न्यूनतम</span></li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) फ़सल का नाम:</span> शिमला मिर्च (Capsicum)
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) मात्रा / खुराक:</span> 30 किलोग्राम/हेक्टेयर की दर से मिट्टी में दो बार प्रयोग।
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
                <span className="block sm:inline">S.O. 2346 (E) Dated 26-05-2025</span>
              </p>
            </div>

            <div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">
                <span className="font-semibold block sm:inline">Title of Biostimulant: IQASAN-G</span>{" "}
                <span className="block sm:inline">(7) Humic Acid 1.5% (Granules)</span>
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Composition:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li>(i) Humic acid (as Potassium humate obtained from Leonardite mineral source): 1.5% by weight, minimum</li>
                <li>(ii) Bentonite as carrier: 98.5% by weight, maximum</li>
                {/* <li>(iii) Demineralized aqua per cent. by weight: QS</li> */}
                <li>(iv) Total (per cent): 100</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Specifications:
              </h2>
              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li><span>(i)</span> <span>Humic acid:</span> <span>1.5% by weight, minimum</span></li>
                <li><span>(ii)</span> <span>Total organic carbon:</span> <span>1.32% by weight, minimum</span></li>
                <li><span>(iii)</span> <span>Bulk density:</span> <span>1.0403 ± 0.03 g/cc</span></li>
                <li><span>(iv)</span> <span>Organic matter:</span> <span>2.28% by weight, minimum</span></li>
                <li><span>(v)</span> <span>pH (10% aqueous solution):</span> <span>6.0–8.0</span></li>
                <li><span>(vi)</span> <span>Solubility:</span> <span>11%, minimum</span></li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 mb-2 text-sm sm:text-base">
                <span className="font-semibold">(a) Name of crop:</span> Chilli
              </p>
              <p className="text-gray-700 text-sm sm:text-base">
                <span className="font-semibold">(b) Dose:</span> Two soil applications at 30 kg/ha.
              </p>
            </div>
            {/* 
            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Product / Packaging Details:
              </h2>

              <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                <li>
                  <span className="font-semibold">DRC License No.:</span>{" "}
                  <span>LCBWD0820250073</span>
                </li>
                <li>
                  <span className="font-semibold">Batch No.:</span>{" "}
                  <span>IQSG1226</span>
                </li>
                <li>
                  <span className="font-semibold">Manufacturing Date:</span>{" "}
                  <span>14/12/2026</span>
                </li>
                <li>
                  <span className="font-semibold">Expiry Date:</span>{" "}
                  <span>13/12/2029</span>
                </li>
                <li>
                  <span className="font-semibold">MRP:</span>{" "}
                  <span>₹1,899</span>
                </li>
                <li>
                  <span className="font-semibold">USP:</span>{" "}
                  <span>₹189.90 per Kg</span>
                </li>
                <li>
                  <span className="font-semibold">Net Weight:</span>{" "}
                  <span>10 Kg</span>
                </li>
              </ul>
            </div> */}

          </div>
        </div>
      </div>
    </div>
  );
}
