import type { Phase, PhaseSource } from './types';
import type { Locale } from '../i18n';

export const phases: PhaseSource[] = [
  {
    name: { en: 'Research', vi: 'Nghiên cứu', ja: 'リサーチ' },
    description: {
      en: 'Map how the work is done today and find what is worth automating.',
      vi: 'Khảo sát cách công việc đang được thực hiện và tìm những phần đáng để tự động hóa.',
      ja: '現在の業務の進め方を洗い出し、自動化する価値のある部分を見つけます。',
    },
    input: {
      en: 'Three months of customer messages',
      vi: 'Ba tháng tin nhắn khách hàng',
      ja: '3か月分の顧客メッセージ',
    },
    output: {
      en: 'A ranked list of repeated complaints',
      vi: 'Danh sách các phàn nàn lặp lại, được xếp theo thứ tự ưu tiên',
      ja: '繰り返し寄せられる不満を優先度順に並べたリスト',
    },
  },
  {
    name: { en: 'Design', vi: 'Thiết kế', ja: '設計' },
    description: {
      en: 'Plan the workflow, including where a person checks or approves.',
      vi: 'Lên kế hoạch cho quy trình, gồm cả những bước cần người kiểm tra hoặc phê duyệt.',
      ja: '人が確認・承認するポイントも含めて、ワークフローを設計します。',
    },
    input: {
      en: 'That list and your team’s routine',
      vi: 'Danh sách đó và quy trình làm việc hằng ngày của nhóm bạn',
      ja: 'そのリストとチームの日々の業務',
    },
    output: {
      en: 'A flow: collect, group with AI, a person approves',
      vi: 'Một quy trình: thu thập, phân nhóm bằng AI, người phê duyệt',
      ja: '収集し、AIで分類し、人が承認するフロー',
    },
  },
  {
    name: { en: 'Build', vi: 'Xây dựng', ja: '構築' },
    description: {
      en: 'Connect your tools and write the code the workflow needs.',
      vi: 'Kết nối các công cụ của bạn và viết mã mà quy trình cần.',
      ja: 'お使いのツールを連携し、ワークフローに必要なコードを書きます。',
    },
    input: {
      en: 'Your inbox and task board',
      vi: 'Hộp thư và bảng công việc của bạn',
      ja: 'メール受信箱とタスクボード',
    },
    output: {
      en: 'A working workflow that drafts tasks',
      vi: 'Một quy trình đang chạy, tự soạn thảo công việc',
      ja: 'タスクの下書きを自動作成するワークフロー',
    },
  },
  {
    name: { en: 'Maintain', vi: 'Duy trì', ja: '保守' },
    description: {
      en: 'Fix and adjust it as your process changes.',
      vi: 'Sửa và điều chỉnh khi quy trình của bạn thay đổi.',
      ja: '業務の変化に合わせて修正・調整します。',
    },
    input: {
      en: 'New kinds of complaints',
      vi: 'Những loại phàn nàn mới',
      ja: '新たな種類の不満',
    },
    output: {
      en: 'Adjusted rules and a fresh list',
      vi: 'Quy tắc đã điều chỉnh và danh sách mới',
      ja: '調整済みのルールと新しいリスト',
    },
  },
];

export function getPhases(lang: Locale): Phase[] {
  return phases.map((p) => ({
    name: p.name[lang],
    description: p.description[lang],
    input: p.input[lang],
    output: p.output[lang],
  }));
}
