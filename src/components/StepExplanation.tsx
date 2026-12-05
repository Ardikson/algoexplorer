import type { SortStep } from '../algorithms/types'

const labels: Record<SortStep['kind'], string> = {
  start: 'Подготовка',
  compare: 'Сравнение',
  swap: 'Перестановка',
  keep: 'Без изменений',
  'mark-sorted': 'Элемент на месте',
  'early-exit': 'Ранний выход',
  done: 'Готово',
}

interface Props {
  step: SortStep
  verified: boolean | null
}

export function StepExplanation({ step, verified }: Props) {
  return (
    <div className="card explanation">
      <div className="card-title">
        Что происходит
        <span className={`badge badge-${step.kind}`}>{labels[step.kind]}</span>
      </div>
      <p className="explanation-text">
        {step.message}
      </p>
      {verified !== null && (
        <div className={`check ${verified ? 'check-ok' : 'check-fail'}`}>
          {verified
            ? '✓ Проверка пройдена: массив упорядочен, все элементы на месте'
            : '✗ Что-то пошло не так: результат не отсортирован'}
        </div>
      )}
    </div>
  )
}
