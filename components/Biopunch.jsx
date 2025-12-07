"use client";

export default function BiostimulantInfo() {
  return (
    <div className="min-h-screen from-green-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hindi Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center border-b-2 border-green-600 pb-4">
            जैवउत्तेजक जानकारी
          </h1>
          
          <div className="space-y-6">
            <div>
              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">राजपत्र अधिसूचना संख्या और दिनांक:</span> S.O. 3741 (E) दिनांक 13-08-2025
              </p>
            </div>
            
            <div>
              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">जैवउत्तेजक का शीर्षक:</span> (6) बायोस्टिमुलेंट साइटोकाइनिन 0.2% (लिक्विड)
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">संरचना:</h2>
              <ul className="space-y-2 text-gray-700">
                <li>(i) साइटोकाइनिन (स्रोत: Zea mays कर्नेल): 0.02% w/v न्यूनतम</li>
                <li>(ii) पोटैशियम सोर्बेट: 0.001% w/v न्यूनतम</li>
                <li>(iii) डीमिनरलाइज्ड एक्वा, वजन प्रतिशत: QS</li>
                <li>(iv) कुल (प्रतिशत): 100</li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">विशेष विवरण</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-green-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">क्र. सं.</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">पैरामीटर</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">मान</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(i)</td>
                      <td className="border border-gray-300 px-4 py-2">साइटोकाइनिन</td>
                      <td className="border border-gray-300 px-4 py-2">0.02% w/v न्यूनतम</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(ii)</td>
                      <td className="border border-gray-300 px-4 py-2">pH (10% घोल)</td>
                      <td className="border border-gray-300 px-4 py-2">6.5 ± 0.5</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(iii)</td>
                      <td className="border border-gray-300 px-4 py-2">ऑर्गेनिक कार्बन</td>
                      <td className="border border-gray-300 px-4 py-2">0.911% w/v न्यूनतम</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(iv)</td>
                      <td className="border border-gray-300 px-4 py-2">विशिष्ट गुरुत्व</td>
                      <td className="border border-gray-300 px-4 py-2">1.01 ± 0.02</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(v)</td>
                      <td className="border border-gray-300 px-4 py-2">विलेयता</td>
                      <td className="border border-gray-300 px-4 py-2">100%</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(vi)</td>
                      <td className="border border-gray-300 px-4 py-2">कुल घुलनशील ठोस पदार्थ</td>
                      <td className="border border-gray-300 px-4 py-2">0.151% w/v न्यूनतम</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">(a) फ़सल का नाम:</span> शिमला मिर्च (Capsicum)
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">(b) मात्रा / खुराक:</span> 750 ml/ha पर तीन पर्णीय छिड़काव
              </p>
            </div>
          </div>
        </div>

        {/* English Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center border-b-2 border-blue-600 pb-4">
            Biostimulant Information
          </h1>
          
          <div className="space-y-6">
            <div>
              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">Gazette Notification number and Date:</span> S.O. 3741 (E) Dated 13-08-2025
              </p>
            </div>
            
            <div>
              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">Title of Biostimulant:</span> (6) Cytokinin 0.2% (Liquid)
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Composition:</h2>
              <ul className="space-y-2 text-gray-700">
                <li>(i) Cytokinin (Source: Zea mays kernel): 0.02% w/v min</li>
                <li>(ii) Potassium sorbate: 0.001% w/v min</li>
                <li>(iii) Demineralized aqua per cent. by weight: QS</li>
                <li>(iv) Total (per cent): 100</li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-blue-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">S. No.</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Parameters</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(i)</td>
                      <td className="border border-gray-300 px-4 py-2">Cytokinin</td>
                      <td className="border border-gray-300 px-4 py-2">0.02% w/v min</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(ii)</td>
                      <td className="border border-gray-300 px-4 py-2">pH (10% Solution)</td>
                      <td className="border border-gray-300 px-4 py-2">6.5 ± 0.5</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(iii)</td>
                      <td className="border border-gray-300 px-4 py-2">Organic carbon</td>
                      <td className="border border-gray-300 px-4 py-2">0.911% w/v min</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(iv)</td>
                      <td className="border border-gray-300 px-4 py-2">Specific gravity</td>
                      <td className="border border-gray-300 px-4 py-2">1.01 ± 0.02</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">(v)</td>
                      <td className="border border-gray-300 px-4 py-2">Solubility</td>
                      <td className="border border-gray-300 px-4 py-2">100%</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">(vi)</td>
                      <td className="border border-gray-300 px-4 py-2">Total dissolved solids</td>
                      <td className="border border-gray-300 px-4 py-2">0.151% w/v min</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">(a) Name of crop:</span> Capsicum
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">(b) Dose:</span> Three foliar applications at 750 ml/ha
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
