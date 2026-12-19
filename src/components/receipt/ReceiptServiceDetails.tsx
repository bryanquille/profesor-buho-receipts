import { convertTimeToHours } from "../../lib/utils"

interface ReceiptServiceDetailsPropsTypes {
  subjectOrService: string;
  modality: string;
  dateOfClasses: string;
  hoursOfClasses: string;
  subtotal: number;
  isTextLightTheme: boolean;
}

function ReceiptServiceDetails({
  subjectOrService,
  modality,
  dateOfClasses,
  hoursOfClasses,
  subtotal,
  isTextLightTheme }: ReceiptServiceDetailsPropsTypes) {

  const parsedHours = convertTimeToHours(hoursOfClasses)
  const totalHours = Number.isFinite(parsedHours) ? parsedHours.toFixed(2) : '0.00'

  return (
    <div className="mb-1.5 flex justify-between items-center">
      <div>
        <p className={`flex justify-start items-center gap-2 font-semibold text-lg ${isTextLightTheme ? 'text-slate-950' : 'text-slate-950 dark:text-primary-neutral'}`}>
          <span>{subjectOrService}</span>
          <span>({modality})</span>
        </p>
        <p className={`text-sm ${isTextLightTheme ? 'text-gray-600' : 'text-gray-600 dark:text-gray-300'}`}>
          <time dateTime={dateOfClasses}>
            {dateOfClasses.split('-').reverse().join('/')}
          </time>
          <span> - {totalHours} {Number(totalHours) > 1 ? 'Horas' : 'Hora'}</span>
        </p>
      </div>
      <p className={`text-xl ${isTextLightTheme ? 'text-slate-950' : 'text-slate-950 dark:text-primary-neutral'}`}>
        ${(Number(subtotal) || 0).toFixed(2)}
      </p>
    </div>
  )
}

export default ReceiptServiceDetails