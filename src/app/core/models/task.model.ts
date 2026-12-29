export type TaskStatus = 'backlog' | 'in_progress' | 'doing' | 'qa' | 'done';
export type TaskPriority = 'low' | 'normal' | 'high';
export type QaResult = 'not_started' | 'pending' | 'approved' | 'rejected';

export interface QaChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  user_id: string;
  project: string; // Nome / etiqueta do projeto (ex: Projeto 1)
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_at: string | null;
  qa_checklist: QaChecklistItem[];
  qa_result: QaResult;
  qa_notes: string; // Motivo obrigatório em reprovação/pendência ou observação
  images: string[]; // Lista de imagens (miniaturas com lightbox)
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  // Campos de compatibilidade legada
  project_id?: string;
  tags?: string[];
  checklist?: any[];
  work_mode?: string;
  metadata?: Record<string, unknown>;
}

export interface CreateTaskDto {
  title: string;
  project?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_at?: string | null;
  qa_checklist?: QaChecklistItem[];
  qa_result?: QaResult;
  qa_notes?: string;
  images?: string[];
  project_id?: string;
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {
  completed_at?: string | null;
}

export const PROJECT_PALETTE: readonly string[] = [
  '#163D36', // Petrol Green
  '#1D4ED8', // Royal Blue
  '#0F766E', // Deep Teal
  '#B45309', // Burnt Amber
  '#BE185D', // Deep Rose
  '#4338CA', // Deep Indigo
  '#C2410C', // Terracotta
  '#15803D', // Forest Green
  '#0369A1', // Ocean Blue
  '#6D28D9', // Plum
  '#4D7C0F', // Olive Lime
];

export function getProjectColor(project?: string | null): string {
  const name = (project || '').trim();
  if (!name) return '#516E68';
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % PROJECT_PALETTE.length;
  return PROJECT_PALETTE[index];
}
