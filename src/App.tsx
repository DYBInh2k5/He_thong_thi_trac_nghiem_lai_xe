import { useState, useEffect, useCallback } from 'react';
import { questions, licenseTypes } from './data/questions';
import type { LicenseType, Question } from './data/questions';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Home as HomeIcon,
  RefreshCw,
  Eye,
  Car,
  Bike,
  Maximize2,
  X
} from 'lucide-react';

type QuizState = 'HOME' | 'QUIZ' | 'RESULT';

function App() {
  const [view, setView] = useState<QuizState>('HOME');
  const [selectedLicense, setSelectedLicense] = useState<LicenseType | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showImageModal, setShowImageModal] = useState<string | null>(null);

  const startQuiz = (license: LicenseType) => {
    setSelectedLicense(license);
    // Shuffle and pick questions (for now just use all or slice)
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    setQuizQuestions(shuffled.slice(0, license.totalQuestions));
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setTimeLeft(license.timeLimit * 60);
    setIsFinished(false);
    setView('QUIZ');
  };

  const finishQuiz = useCallback(() => {
    setIsFinished(true);
    setView('RESULT');
  }, []);

  useEffect(() => {
    let timer: number;
    if (view === 'QUIZ' && timeLeft > 0 && !isFinished) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [view, timeLeft, isFinished, finishQuiz]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const calculateResult = () => {
    let correctCount = 0;
    let failedDueToCritical = false;
    
    quizQuestions.forEach(q => {
      const userAnswer = userAnswers[q.id];
      if (userAnswer === q.correctAnswer) {
        correctCount++;
      } else if (q.isCritical && userAnswer !== undefined) {
        failedDueToCritical = true;
      }
    });

    const isPassed = !failedDueToCritical && correctCount >= (selectedLicense?.requiredCorrect || 0);
    
    return {
      correctCount,
      totalCount: quizQuestions.length,
      isPassed,
      failedDueToCritical
    };
  };

  const renderHome = () => {
    const categories = [
      { name: 'Mô tô', types: licenseTypes.filter(l => ['A1', 'A', 'B1'].includes(l.id)) },
      { name: 'Ô tô', types: licenseTypes.filter(l => ['B', 'C1', 'C', 'D1', 'D2', 'D'].includes(l.id)) },
      { name: 'Rơ moóc / Chuyên dụng', types: licenseTypes.filter(l => ['BE', 'C1E', 'CE', 'D1E', 'D2E', 'DE'].includes(l.id)) },
    ];

    return (
      <div className="max-w-6xl mx-auto p-6 text-white">
        <h1 className="text-5xl font-extrabold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Hệ Thống Thi Trắc Nghiệm GPLX 2025
        </h1>
        <p className="text-center text-gray-400 mb-12 text-lg">
          Cập nhật theo Luật Trật tự, an toàn giao thông đường bộ 2024
        </p>
        
        <div className="space-y-12">
          {categories.map((cat) => (
            <div key={cat.name}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 border-l-4 border-blue-500 pl-4">
                {cat.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.types.map((license) => (
                  <div 
                    key={license.id}
                    onClick={() => startQuiz(license)}
                    className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 cursor-pointer transition-all hover:scale-105 group shadow-lg hover:shadow-blue-900/20"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-blue-900/30 rounded-xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {license.id.startsWith('A') || license.id === 'B1' ? <Bike size={28} /> : <Car size={28} />}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-blue-300">{license.name}</h3>
                        <span className="text-xs text-gray-500 uppercase font-mono">{license.id}</span>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-6 text-sm line-clamp-2 h-10 leading-relaxed">
                      {license.description}
                    </p>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-700/50 text-xs font-semibold text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} /> {license.timeLimit} phút
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 size={14} /> {license.totalQuestions} câu
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    if (!currentQuestion) return null;

    return (
      <div className="max-w-5xl mx-auto p-4 md:p-6 text-white min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 bg-gray-800 p-4 rounded-lg sticky top-4 z-10 shadow-lg border border-gray-700">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('HOME')} className="p-2 hover:bg-gray-700 rounded-full">
              <HomeIcon size={24} />
            </button>
            <div>
              <h2 className="font-bold text-lg">{selectedLicense?.name}</h2>
              <p className="text-xs text-gray-400">Câu {currentQuestionIndex + 1}/{quizQuestions.length}</p>
            </div>
          </div>
          
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xl ${timeLeft < 60 ? 'bg-red-900/50 text-red-400' : 'bg-blue-900/50 text-blue-400'}`}>
            <Clock size={20} />
            {formatTime(timeLeft)}
          </div>

          <button 
            onClick={finishQuiz}
            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-bold transition-colors"
          >
            Nộp bài
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-800 h-2 mb-6 rounded-full overflow-hidden border border-gray-700">
          <div 
            className="bg-blue-500 h-full transition-all duration-300" 
            style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
          ></div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 flex-grow">
          {/* Main Question Area */}
          <div className="flex-grow bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
            {currentQuestion.isCritical && (
              <div className="flex items-center gap-2 text-red-400 mb-4 bg-red-900/20 p-2 rounded border border-red-900/50 w-fit">
                <AlertCircle size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Câu hỏi điểm liệt</span>
              </div>
            )}
            
              <h3 className="text-xl md:text-2xl font-semibold mb-6 leading-relaxed">
                <span className="text-blue-400 mr-2">[{currentQuestion.category}]</span>
                {currentQuestion.content}
              </h3>

            {currentQuestion.image && (
              <div className="mb-6 relative group">
                <div 
                  className="rounded-xl overflow-hidden border-2 border-gray-700 bg-white p-2 shadow-inner cursor-zoom-in"
                  onClick={() => setShowImageModal(currentQuestion.image!)}
                >
                  <img 
                    src={currentQuestion.image} 
                    alt="Traffic Situation" 
                    className="max-h-80 mx-auto object-contain transition-transform group-hover:scale-[1.02]" 
                  />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowImageModal(currentQuestion.image!);
                    }}
                    className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Phóng to"
                  >
                    <Maximize2 size={20} />
                  </button>
                </div>
                <p className="text-center text-xs text-gray-500 mt-2 italic font-medium">
                  Nhấp vào ảnh để xem kích thước đầy đủ
                </p>
              </div>
            )}

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(currentQuestion.id, idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all flex items-start gap-3 group
                    ${userAnswers[currentQuestion.id] === idx 
                      ? 'bg-blue-600 border-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                      : 'bg-gray-700 border-gray-600 hover:border-gray-400'}`}
                >
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5
                    ${userAnswers[currentQuestion.id] === idx ? 'bg-white border-white text-blue-600' : 'border-gray-400 text-gray-400 group-hover:border-white group-hover:text-white'}`}>
                    {idx + 1}
                  </div>
                  <span className="text-lg">{option}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Question Navigation Sidebar */}
          <div className="w-full md:w-64 bg-gray-800 p-4 rounded-xl border border-gray-700 h-fit sticky top-24">
            <h4 className="font-bold mb-4 text-gray-400 uppercase text-xs tracking-widest">Danh sách câu hỏi</h4>
            <div className="grid grid-cols-5 gap-2">
              {quizQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-10 h-10 rounded-md text-sm font-bold transition-all
                    ${currentQuestionIndex === idx ? 'ring-2 ring-blue-400' : ''}
                    ${userAnswers[q.id] !== undefined ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-400'}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between mt-8 pb-8">
          <button
            disabled={currentQuestionIndex === 0}
            onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 disabled:opacity-50 transition-all font-bold"
          >
            <ChevronLeft size={20} /> Câu trước
          </button>
          
          <button
            disabled={currentQuestionIndex === quizQuestions.length - 1}
            onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-all font-bold"
          >
            Câu tiếp <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  };

  const renderResult = () => {
    const { correctCount, totalCount, isPassed, failedDueToCritical } = calculateResult();

    return (
      <div className="max-w-3xl mx-auto p-6 text-white text-center">
        <div className={`p-8 rounded-2xl border-2 mb-8 ${isPassed ? 'bg-green-900/20 border-green-500/50' : 'bg-red-900/20 border-red-500/50'}`}>
          {isPassed ? (
            <CheckCircle2 size={80} className="mx-auto text-green-500 mb-4" />
          ) : (
            <XCircle size={80} className="mx-auto text-red-500 mb-4" />
          )}
          
          <h2 className={`text-4xl font-bold mb-2 ${isPassed ? 'text-green-400' : 'text-red-400'}`}>
            {isPassed ? 'CHÚC MỪNG!' : 'KHÔNG ĐẠT'}
          </h2>
          <p className="text-xl text-gray-300 mb-6">
            Bạn đã trả lời đúng <span className="font-bold text-white">{correctCount}/{totalCount}</span> câu hỏi
          </p>

          {!isPassed && failedDueToCritical && (
            <div className="flex items-center justify-center gap-2 text-red-400 bg-red-900/30 p-3 rounded-lg border border-red-900/50 mb-6">
              <AlertCircle size={20} />
              <span>Bạn đã sai câu hỏi điểm liệt!</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => startQuiz(selectedLicense!)}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold transition-all"
            >
              <RefreshCw size={20} /> Làm lại bài thi
            </button>
            <button 
              onClick={() => setView('HOME')}
              className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 px-8 py-4 rounded-xl font-bold transition-all"
            >
              <HomeIcon size={20} /> Quay về trang chủ
            </button>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
          <Eye size={24} /> Xem lại bài làm
        </h3>
        
        <div className="space-y-6 text-left">
          {quizQuestions.map((q, idx) => {
            const userAnswer = userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            
            return (
              <div key={q.id} className={`p-6 rounded-xl border ${isCorrect ? 'bg-green-900/10 border-green-900/30' : 'bg-red-900/10 border-red-900/30'}`}>
                <div className="flex items-start gap-4 mb-4">
                  <span className="bg-gray-700 px-2 py-1 rounded text-xs font-bold uppercase">Câu {idx + 1}</span>
                  {q.isCritical && <span className="text-red-400 text-xs font-bold uppercase tracking-widest border border-red-900/50 px-2 py-1 rounded">Điểm liệt</span>}
                </div>
                <p className="text-lg font-medium mb-4">{q.content}</p>
                {q.image && (
                  <div 
                    className="mb-4 cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setShowImageModal(q.image!)}
                  >
                    <img src={q.image} alt="Traffic situation" className="max-h-48 rounded-lg border border-gray-700 bg-white p-1" />
                  </div>
                )}
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => (
                    <div 
                      key={oIdx}
                      className={`p-3 rounded-lg text-sm flex items-center gap-3
                        ${oIdx === q.correctAnswer ? 'bg-green-600/30 text-green-300 border border-green-600/50' : ''}
                        ${userAnswer === oIdx && oIdx !== q.correctAnswer ? 'bg-red-600/30 text-red-300 border border-red-600/50' : ''}
                        ${oIdx !== q.correctAnswer && userAnswer !== oIdx ? 'text-gray-500' : ''}
                      `}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px]
                        ${oIdx === q.correctAnswer ? 'bg-green-500 border-green-500 text-white' : 'border-gray-600'}
                      `}>
                        {oIdx + 1}
                      </div>
                      {opt}
                    </div>
                  ))}
                </div>
                {q.explanation && (
                  <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-900/30 text-sm text-blue-200">
                    <span className="font-bold">Giải thích: </span>{q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-950 font-sans">
      <main className="py-8">
        {view === 'HOME' && renderHome()}
        {view === 'QUIZ' && renderQuiz()}
        {view === 'RESULT' && renderResult()}
      </main>

      {/* Image Zoom Modal */}
      {showImageModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 animate-in fade-in duration-200"
          onClick={() => setShowImageModal(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2"
            onClick={() => setShowImageModal(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={showImageModal} 
            alt="Large view" 
            className="max-w-full max-h-full object-contain shadow-2xl rounded-lg border border-white/10"
          />
        </div>
      )}
    </div>
  );
}

export default App;
