
import React, { useState } from 'react';
import { Pet, UserProfile } from '../types';

interface Props {
  pet: Pet;
  onBack: () => void;
  onSubmit: () => void;
  onConfirm: () => Promise<void>;
  onViewMessages: () => void;
  userProfile: UserProfile | null;
}

type FormStep = 1 | 2 | 3 | 'success';

const ApplicationForm: React.FC<Props> = ({ pet, onBack, onSubmit, onConfirm, onViewMessages, userProfile }) => {
  const [step, setStep] = useState<FormStep>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState(userProfile?.name || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [email, setEmail] = useState(userProfile?.email || '');
  const [address, setAddress] = useState(userProfile?.address || '');
  const [experience, setExperience] = useState('');
  const [reason, setReason] = useState('');
  const [environment, setEnvironment] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Validation helpers
  const isStep1Valid = name.trim() !== '' && phone.trim() !== '';
  const isStep2Valid = reason.trim() !== '';

  const nextStep = async () => {
    if (step === 1) {
      if (!isStep1Valid) {
        alert('お名前と電話番号を入力してください。');
        return;
      }
      setStep(2);
    }
    else if (step === 2) {
      if (!isStep2Valid) {
        alert('メッセージを入力してください。');
        return;
      }
      setStep(3);
    }
    else if (step === 3) {
      if (isConfirmed) {
        setIsLoading(true);
        try {
          await onConfirm();
          setStep('success');
        } catch (error) {
          console.error('Submission error:', error);
          alert('申請の送信に失敗しました。もう一度お試しください。');
        } finally {
          setIsLoading(false);
        }
      } else {
        alert('規約への同意と内容の確認チェックをお願いします。');
      }
    }
  };

  const prevStep = () => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === 1) onBack();
  };

  const isButtonDisabled =
    (step === 1 && !isStep1Valid) ||
    (step === 2 && !isStep2Valid) ||
    (step === 3 && !isConfirmed);

  if (step === 'success') {
    return (
      <div className="h-screen bg-white flex flex-col items-center justify-center px-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-500">
          <span className="material-icons-round text-6xl">check_circle</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">送信が完了しました！</h2>
        <p className="text-gray-500 mb-10 leading-relaxed">
          里親申請を受け付けました。<br />
          保護主からの連絡をお待ちください。通常2〜3日以内にメッセージが届きます。
        </p>
        <button
          onClick={onSubmit}
          className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-2xl shadow-lg transition-all active:scale-95 mb-4"
        >
          ホームに戻る
        </button>
        <button
          onClick={onViewMessages}
          className="w-full py-4 bg-white border-2 border-gray-100 hover:border-primary/30 text-gray-700 font-bold text-lg rounded-2xl transition-all active:scale-95"
        >
          メッセージ通知を確認する
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 bg-white">
        <button onClick={prevStep} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
          <span className="material-icons-round text-2xl text-gray-700">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900">
          {step === 3 ? '内容の確認' : '里親申請'}
        </h1>
        <div className="w-10"></div>
      </div>

      {/* Progress */}
      <div className="px-6 py-6 bg-white">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-primary tracking-wider uppercase">
            STEP {step}/3
          </span>
          <span className="text-xs text-gray-400 font-medium">
            {step === 1 && '応募者情報の入力'}
            {step === 2 && '経験とメッセージ'}
            {step === 3 && '最終確認'}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-6 pb-32 overflow-y-auto no-scrollbar">
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <p className="text-sm text-gray-500 leading-relaxed">
              里親になるための第一歩として、あなたの情報と飼育環境について教えてください。
            </p>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">person</span>
                お名前 <span className="text-red-500 text-xs font-normal">※入力必須</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
                placeholder="例：山田 太郎"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">phone</span>
                電話番号 <span className="text-red-500 text-xs font-normal">※入力必須</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
                placeholder="例：090-1234-5678"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">home</span>
                飼育環境
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['持ち家 (一戸建て)', '持ち家 (集合住宅)', '賃貸 (ペット可)', 'その他'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAddress(type)}
                    className={`border-2 rounded-xl p-4 text-center transition-all text-sm font-bold ${address === type
                      ? 'border-primary bg-yellow-50 text-primary-dark shadow-sm'
                      : 'border-gray-100 text-gray-600 hover:border-gray-200'
                      }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">diversity_3</span>
                家族構成
              </label>
              <div className="relative">
                <select className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 pl-4 pr-10 text-gray-900 focus:ring-primary focus:border-primary appearance-none font-medium">
                  <option>一人暮らし</option>
                  <option>夫婦2人</option>
                  <option>家族 (子供あり)</option>
                  <option>家族 (高齢者と同居)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <span className="material-icons-round">expand_more</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">schedule</span>
                お留守番の時間 (平均)
              </label>
              <input
                className="w-full bg-gray-50 border-gray-100 rounded-xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium"
                placeholder="例: 平日 4〜6時間程度"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
            <p className="text-sm text-gray-500 leading-relaxed">
              これまでのペットとの関わりや、保護主へのメッセージを入力してください。
            </p>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">history_edu</span>
                飼育経験
              </label>
              <div className="flex gap-4">
                {['あり', 'なし'].map(exp => (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => setExperience(exp)}
                    className={`flex-1 border-2 rounded-xl p-4 flex items-center justify-center gap-2 font-bold transition-all ${experience === exp
                      ? 'border-primary bg-yellow-50 text-primary-dark'
                      : 'border-gray-100 text-gray-600'
                      }`}
                  >
                    <span className="material-icons-round text-xl">
                      {exp === 'あり' ? 'check_circle' : 'cancel'}
                    </span>
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="material-icons-round text-primary">chat</span>
                メッセージ <span className="text-red-500 text-xs font-normal">※入力必須</span>
              </label>
              <textarea
                rows={5}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-gray-50 border-gray-100 rounded-2xl py-4 px-4 text-gray-900 focus:ring-primary placeholder-gray-400 font-medium resize-none"
                placeholder="家族に迎えたい理由や、現在の不安な点などをご記入ください。"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="bg-background-light p-6 rounded-3xl space-y-4">
              <h3 className="font-bold text-gray-900 border-b border-gray-200 pb-2">入力内容の確認</h3>

              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-gray-400">お名前</div>
                <div className="text-gray-900 font-bold text-right">{name}</div>

                <div className="text-gray-400">電話番号</div>
                <div className="text-gray-900 font-bold text-right">{phone}</div>

                <div className="text-gray-400">飼育環境</div>
                <div className="text-gray-900 font-bold text-right">{address}</div>

                <div className="text-gray-400">家族構成</div>
                <div className="text-gray-900 font-bold text-right">夫婦2人</div>

                <div className="text-gray-400">飼育経験</div>
                <div className="text-gray-900 font-bold text-right">{experience}</div>

                <div className="text-gray-400 col-span-2 mt-2 border-t border-gray-200 pt-2">メッセージ</div>
                <div className="text-gray-700 bg-white p-3 rounded-xl col-span-2 min-h-[60px] italic">
                  {reason}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2">
              <input
                type="checkbox"
                id="confirm"
                checked={isConfirmed}
                onChange={(e) => setIsConfirmed(e.target.checked)}
                className="mt-1 rounded text-primary focus:ring-primary cursor-pointer w-5 h-5 border-gray-300 transition-all"
              />
              <label htmlFor="confirm" className="text-xs text-gray-500 leading-tight cursor-pointer font-medium select-none">
                入力した内容に間違いがないことを確認しました。また、里親決定後のトライアル期間に関する規約に同意します。
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white/95 backdrop-blur-md border-t border-gray-100 z-50">
        <button
          onClick={nextStep}
          disabled={isButtonDisabled}
          className={`w-full h-14 rounded-2xl text-white font-bold text-lg flex items-center justify-center space-x-2 transition-all ${isButtonDisabled
            ? 'bg-gray-300 cursor-not-allowed opacity-60'
            : 'bg-primary hover:bg-primary-dark shadow-primary active:scale-95'
            }`}
        >
          <span>{isLoading ? '送信中...' : (step === 3 ? '申請を確定する' : '次へ')}</span>
          <span className="material-icons-round text-xl">
            {step === 3 ? 'send' : 'arrow_forward'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ApplicationForm;
