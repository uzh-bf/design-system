'use client'

import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { enUS } from 'date-fns/locale'
import dayjs from 'dayjs'
import { Clock } from 'lucide-react'
import * as React from 'react'
import { useImperativeHandle } from 'react'
import { DayPicker, DayPickerProps } from 'react-day-picker'
import { twMerge } from 'tailwind-merge'
import FormLabel from './FormLabel'
import { testAttrs, type TestSelectors } from './lib/testSelectors'
import { cn } from './lib/utils'
import Tooltip from './Tooltip'
import { Button } from './ui/button'
import { Calendar } from './ui/calendar'
import { Input } from './ui/input'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

// ! based on: https://github.com/hsuanyi-chou/shadcn-ui-expansions/blob/fab06096fe6b151c3915694f627f16b10e97e264/components/ui/datetime-picker.tsx

// ---------- utils start ----------
/**
 * regular expression to check for valid hour format (01-23)
 */
function isValidHour(value: string) {
  return /^(0[0-9]|1[0-9]|2[0-3])$/.test(value)
}

/**
 * regular expression to check for valid 12 hour format (01-12)
 */
function isValid12Hour(value: string) {
  return /^(0[1-9]|1[0-2])$/.test(value)
}

/**
 * regular expression to check for valid minute format (00-59)
 */
function isValidMinuteOrSecond(value: string) {
  return /^[0-5][0-9]$/.test(value)
}

type GetValidNumberConfig = { max: number; min?: number; loop?: boolean }

function getValidNumber(
  value: string,
  { max, min = 0, loop = false }: GetValidNumberConfig
) {
  let numericValue = parseInt(value, 10)

  if (!Number.isNaN(numericValue)) {
    if (!loop) {
      if (numericValue > max) numericValue = max
      if (numericValue < min) numericValue = min
    } else {
      if (numericValue > max) numericValue = min
      if (numericValue < min) numericValue = max
    }
    return numericValue.toString().padStart(2, '0')
  }

  return '00'
}

function getValidHour(value: string) {
  if (isValidHour(value)) return value
  return getValidNumber(value, { max: 23 })
}

function getValid12Hour(value: string) {
  if (isValid12Hour(value)) return value
  return getValidNumber(value, { min: 1, max: 12 })
}

function getValidMinuteOrSecond(value: string) {
  if (isValidMinuteOrSecond(value)) return value
  return getValidNumber(value, { max: 59 })
}

type GetValidArrowNumberConfig = {
  min: number
  max: number
  step: number
}

function getValidArrowNumber(
  value: string,
  { min, max, step }: GetValidArrowNumberConfig
) {
  let numericValue = parseInt(value, 10)
  if (!Number.isNaN(numericValue)) {
    numericValue += step
    return getValidNumber(String(numericValue), { min, max, loop: true })
  }
  return '00'
}

function getValidArrowHour(value: string, step: number) {
  return getValidArrowNumber(value, { min: 0, max: 23, step })
}

function getValidArrow12Hour(value: string, step: number) {
  return getValidArrowNumber(value, { min: 1, max: 12, step })
}

function getValidArrowMinuteOrSecond(value: string, step: number) {
  return getValidArrowNumber(value, { min: 0, max: 59, step })
}

function setMinutes(date: Date, value: string) {
  const minutes = getValidMinuteOrSecond(value)
  date.setMinutes(parseInt(minutes, 10))
  return date
}

function setSeconds(date: Date, value: string) {
  const seconds = getValidMinuteOrSecond(value)
  date.setSeconds(parseInt(seconds, 10))
  return date
}

function setHours(date: Date, value: string) {
  const hours = getValidHour(value)
  date.setHours(parseInt(hours, 10))
  return date
}

function set12Hours(date: Date, value: string, period: Period) {
  const hours = parseInt(getValid12Hour(value), 10)
  const convertedHours = convert12HourTo24Hour(hours, period)
  date.setHours(convertedHours)
  return date
}

type TimePickerType = 'minutes' | 'seconds' | 'hours' | '12hours'
type Period = 'AM' | 'PM'

function setDateByType(
  date: Date,
  value: string,
  type: TimePickerType,
  period?: Period
) {
  switch (type) {
    case 'minutes':
      return setMinutes(date, value)
    case 'seconds':
      return setSeconds(date, value)
    case 'hours':
      return setHours(date, value)
    case '12hours': {
      if (!period) return date
      return set12Hours(date, value, period)
    }
    default:
      return date
  }
}

function getDateByType(date: Date | null, type: TimePickerType) {
  if (!date) return '00'
  switch (type) {
    case 'minutes':
      return getValidMinuteOrSecond(String(date.getMinutes()))
    case 'seconds':
      return getValidMinuteOrSecond(String(date.getSeconds()))
    case 'hours':
      return getValidHour(String(date.getHours()))
    case '12hours':
      return getValid12Hour(String(display12HourValue(date.getHours())))
    default:
      return '00'
  }
}

function getArrowByType(value: string, step: number, type: TimePickerType) {
  switch (type) {
    case 'minutes':
      return getValidArrowMinuteOrSecond(value, step)
    case 'seconds':
      return getValidArrowMinuteOrSecond(value, step)
    case 'hours':
      return getValidArrowHour(value, step)
    case '12hours':
      return getValidArrow12Hour(value, step)
    default:
      return '00'
  }
}

/**
 * handles value change of 12-hour input
 * 12:00 PM is 12:00
 * 12:00 AM is 00:00
 */
function convert12HourTo24Hour(hour: number, period: Period) {
  if (period === 'PM') {
    if (hour <= 11) {
      return hour + 12
    }
    return hour
  }

  if (period === 'AM') {
    if (hour === 12) return 0
    return hour
  }
  return hour
}

/**
 * time is stored in the 24-hour form,
 * but needs to be displayed to the user
 * in its 12-hour representation
 */
function display12HourValue(hours: number) {
  if (hours === 0 || hours === 12) return '12'
  if (hours >= 22) return `${hours - 12}`
  if (hours % 12 > 9) return `${hours}`
  return `0${hours % 12}`
}

// ---------- utils end ----------
interface PeriodSelectorProps {
  period: Period
  onPeriodChange?: (period: Period) => void
  id?: string
  ariaLabel?: string
  disabled?: boolean
  date?: Date | null
  onDateChange?: (date: Date | undefined) => void
  onRightFocus?: () => void
  onLeftFocus?: () => void
}

const TimePeriodSelect = React.forwardRef<
  HTMLButtonElement,
  PeriodSelectorProps
>(
  (
    {
      period,
      onPeriodChange,
      date,
      onDateChange,
      onLeftFocus,
      onRightFocus,
      id,
      ariaLabel,
      disabled,
    },
    ref
  ) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return
      if (e.key === 'ArrowRight') onRightFocus?.()
      if (e.key === 'ArrowLeft') onLeftFocus?.()
    }

    const handleValueChange = (value: Period) => {
      onPeriodChange?.(value)
      /**
       * trigger an update whenever the user switches between AM and PM;
       * otherwise user must manually change the hour each time
       */
      if (date) {
        const tempDate = new Date(date)
        const hours = display12HourValue(date.getHours())
        onDateChange?.(
          setDateByType(tempDate, hours.toString(), '12hours', value)
        )
      }
    }

    return (
      <div className="flex h-10 items-center">
        <Select
          value={period}
          disabled={disabled}
          onValueChange={(value) => {
            if (value === 'AM' || value === 'PM') handleValueChange(value)
          }}
        >
          <SelectTrigger
            ref={ref}
            id={id}
            aria-label={ariaLabel ?? 'Period'}
            className="focus:bg-accent focus:text-accent-foreground w-[65px]"
            onKeyDown={handleKeyDown}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AM">AM</SelectItem>
            <SelectItem value="PM">PM</SelectItem>
          </SelectContent>
        </Select>
      </div>
    )
  }
)

TimePeriodSelect.displayName = 'TimePeriodSelect'

interface TimePickerInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  picker: TimePickerType
  resetKey?: number
  date?: Date | null
  onDateChange?: (date: Date | undefined) => void
  period?: Period
  onRightFocus?: () => void
  onLeftFocus?: () => void
}

const TimePickerInput = React.forwardRef<
  HTMLInputElement,
  TimePickerInputProps
>(
  (
    {
      className,
      type = 'tel',
      value,
      id,
      name,
      date = new Date(new Date().setHours(0, 0, 0, 0)),
      onDateChange,
      onChange,
      onKeyDown,
      onBlur,
      picker,
      resetKey,
      period,
      onLeftFocus,
      onRightFocus,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const [draft, setDraft] = React.useState<string | null>(null)
    const lastEmittedTimestamp = React.useRef<number | undefined>(undefined)
    const previousPicker = React.useRef(picker)
    const previousReset = React.useRef(resetKey)
    const calculatedValue = getDateByType(date, picker)

    React.useEffect(() => {
      if (
        date?.getTime() !== lastEmittedTimestamp.current ||
        picker !== previousPicker.current ||
        resetKey !== previousReset.current
      )
        setDraft(null)
      previousPicker.current = picker
      previousReset.current = resetKey
    }, [date, picker, period, resetKey])

    const commitValue = (nextValue: string) => {
      const nextDate = setDateByType(
        date ? new Date(date) : new Date(),
        nextValue,
        picker,
        period
      )
      lastEmittedTimestamp.current = nextDate.getTime()
      onDateChange?.(nextDate)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return
      const input = e.currentTarget
      const collapsed = input.selectionStart === input.selectionEnd
      if (
        e.key === 'ArrowRight' &&
        collapsed &&
        input.selectionEnd === input.value.length &&
        onRightFocus
      ) {
        e.preventDefault()
        onRightFocus()
      } else if (
        e.key === 'ArrowLeft' &&
        collapsed &&
        input.selectionStart === 0 &&
        onLeftFocus
      ) {
        e.preventDefault()
        onLeftFocus()
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        setDraft(null)
        commitValue(
          getArrowByType(calculatedValue, e.key === 'ArrowUp' ? 1 : -1, picker)
        )
      }
    }

    return (
      <Input
        ref={ref}
        id={id ?? generatedId}
        name={name || picker}
        className={cn(
          'focus-visible:border-primary-100 focus-visible:ring-primary-100/20 border-control-border w-12 rounded-md text-center font-mono text-sm tabular-nums [&::-webkit-inner-spin-button]:appearance-none',
          className
        )}
        value={value ?? draft ?? calculatedValue}
        onChange={(e) => {
          onChange?.(e)
          if (e.defaultPrevented) return
          const nextValue = e.target.value
          setDraft(nextValue)
          if (/^\d{1,2}$/.test(nextValue)) commitValue(nextValue)
        }}
        onBlur={(e) => {
          onBlur?.(e)
          setDraft(null)
        }}
        type={type}
        inputMode="decimal"
        onKeyDown={(e) => {
          onKeyDown?.(e)
          handleKeyDown(e)
        }}
        {...props}
      />
    )
  }
)

TimePickerInput.displayName = 'TimePickerInput'

type TimeLabels = Partial<
  Record<'hours' | 'minutes' | 'seconds' | 'period', string>
>

interface TimePickerProps {
  timeLabels?: TimeLabels
  date?: Date | null
  onChange?: (date: Date | undefined) => void
  disabled?: boolean
  resetKey?: number
  hourCycle?: 12 | 24
  /**
   * Determines the smallest unit that is displayed in the datetime picker.
   * Default is 'second'.
   * */
  granularity?: Granularity
  dataHours?: TestSelectors
  dataMinutes?: TestSelectors
  dataSeconds?: TestSelectors
}

interface TimePickerRef {
  minuteRef: HTMLInputElement | null
  hourRef: HTMLInputElement | null
  secondRef: HTMLInputElement | null
}

const TimePicker = React.forwardRef<TimePickerRef, TimePickerProps>(
  (
    {
      date,
      resetKey,
      onChange,
      disabled = false,
      hourCycle = 24,
      granularity = 'second',
      timeLabels,
      dataHours,
      dataMinutes,
      dataSeconds,
    },
    ref
  ) => {
    const minuteRef = React.useRef<HTMLInputElement>(null)
    const hourRef = React.useRef<HTMLInputElement>(null)
    const secondRef = React.useRef<HTMLInputElement>(null)
    const periodRef = React.useRef<HTMLButtonElement>(null)
    const instanceId = React.useId()
    const [pendingPeriod, setPendingPeriod] = React.useState<Period>('AM')
    const period: Period = date
      ? date.getHours() >= 12
        ? 'PM'
        : 'AM'
      : pendingPeriod
    React.useEffect(() => {
      if (!date) setPendingPeriod('AM')
    }, [date, resetKey])
    const inputDate =
      date ??
      new Date(
        new Date().setHours(
          hourCycle === 12 && period === 'PM' ? 12 : 0,
          0,
          0,
          0
        )
      )

    useImperativeHandle(
      ref,
      () => ({
        minuteRef: minuteRef.current,
        hourRef: hourRef.current,
        secondRef: secondRef.current,
        periodRef: periodRef.current,
      }),
      [minuteRef, hourRef, secondRef]
    )
    return (
      <div className="flex items-center justify-center gap-2">
        <label htmlFor={`${instanceId}-hours`} className="cursor-pointer">
          <Clock aria-hidden="true" className="mr-2 h-4 w-4" />
        </label>
        <TimePickerInput
          disabled={disabled}
          picker={hourCycle === 24 ? 'hours' : '12hours'}
          resetKey={resetKey}
          date={inputDate}
          id={`${instanceId}-hours`}
          aria-label={timeLabels?.hours ?? 'Hours'}
          onDateChange={onChange}
          ref={hourRef}
          period={period}
          onRightFocus={() => (minuteRef.current ?? periodRef.current)?.focus()}
          className="h-8 text-sm"
          {...testAttrs(dataHours)}
        />
        {(granularity === 'minute' || granularity === 'second') && (
          <>
            :
            <TimePickerInput
              disabled={disabled}
              picker="minutes"
              id={`${instanceId}-minutes`}
              aria-label={timeLabels?.minutes ?? 'Minutes'}
              resetKey={resetKey}
              date={inputDate}
              onDateChange={onChange}
              ref={minuteRef}
              onLeftFocus={() => hourRef?.current?.focus()}
              onRightFocus={() =>
                (secondRef.current ?? periodRef.current)?.focus()
              }
              className="h-8 text-sm"
              {...testAttrs(dataMinutes)}
            />
          </>
        )}
        {granularity === 'second' && (
          <>
            :
            <TimePickerInput
              disabled={disabled}
              picker="seconds"
              id={`${instanceId}-seconds`}
              aria-label={timeLabels?.seconds ?? 'Seconds'}
              resetKey={resetKey}
              date={inputDate}
              onDateChange={onChange}
              ref={secondRef}
              onLeftFocus={() => minuteRef?.current?.focus()}
              onRightFocus={() => periodRef?.current?.focus()}
              className="h-8 text-sm"
              {...testAttrs(dataSeconds)}
            />
          </>
        )}
        {hourCycle === 12 && (
          <div className="grid gap-1 text-center">
            <TimePeriodSelect
              period={period}
              onPeriodChange={setPendingPeriod}
              id={`${instanceId}-period`}
              ariaLabel={timeLabels?.period}
              disabled={disabled}
              date={date}
              onDateChange={onChange}
              ref={periodRef}
              onLeftFocus={() =>
                (
                  secondRef.current ??
                  minuteRef.current ??
                  hourRef.current
                )?.focus()
              }
            />
          </div>
        )}
      </div>
    )
  }
)
TimePicker.displayName = 'TimePicker'

type Granularity = 'day' | 'hour' | 'minute' | 'second'
type DateTimePickerProps = {
  onBlur?: () => void
  resetKey?: number
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: React.AriaAttributes['aria-invalid']
  /** Control id used to associate the visible field label. */
  id?: string
  /** Accessible name when no visible label is supplied. */
  ariaLabel?: string
  /** Localized names for the time segment controls. */
  timeLabels?: TimeLabels
  ref?: React.Ref<HTMLButtonElement>
  value?: Date
  onChange?: (date: Date | undefined) => void
  onMonthChange?: (date: Date | undefined) => void
  disabled?: boolean
  /** showing `AM/PM` or not. */
  hourCycle?: 12 | 24
  placeholder?: string
  /**
   * Navigation years before and after the current year, rounded down and capped
   * at 100. Zero shows the current year; omitted or invalid values retain the
   * Calendar defaults. Selection and validation are independent of navigation.
   */
  yearRange?: number
  // dayjs format string to display the date in the input field.
  displayFormat?: string
  /**
   * The granularity prop allows you to control the smallest unit that is displayed by DateTimePicker.
   * By default, the value is `second` which shows all time inputs.
   **/
  granularity?: Granularity
  className?: {
    trigger?: string
    input?: string
    label?: string
    tooltip?: string
    error?: string
  }
  /**
   * Show the default month and time when popup the calendar. Default is the current Date().
   **/
  defaultPopupValue?: Date
  data?: TestSelectors
  dataTrigger?: TestSelectors
  dataCalendar?: TestSelectors
  dataHours?: TestSelectors
  dataMinutes?: TestSelectors
  dataSeconds?: TestSelectors
  dataNextMonth?: TestSelectors
  dataPreviousMonth?: TestSelectors
  error?: string
  hideError?: boolean
  isTouched?: boolean
  label?: string
  labelType?: 'small' | 'large'
  align?: 'start' | 'center' | 'end'
  captionLayout?: Pick<
    React.ComponentProps<typeof DayPicker>,
    'captionLayout'
  >['captionLayout']
  required?: boolean
  tooltip?: string | React.ReactNode
} & Pick<
  DayPickerProps,
  'locale' | 'weekStartsOn' | 'showWeekNumber' | 'showOutsideDays'
>

type DateTimePickerRef = HTMLButtonElement

/**
 * This component provides a date and time picker with optional label, error handling, and customizable display and granularity.
 *
 * @param value - The currently selected date value.
 * @param ref - A ref to the visible calendar trigger button.
 * @param onChange - Callback function called when the date value changes.
 * @param onMonthChange - Callback function called when the displayed month changes.
 * @param disabled - Whether the picker is disabled.
 * @param hourCycle - Whether to use 12-hour or 24-hour time format.
 * @param placeholder - Placeholder text shown when no date is selected / the state is undefined.
 * @param yearRange - Navigation years before and after the current year, rounded down and capped at 100; omitted or invalid values retain Calendar defaults.
 * @param displayFormat - The dayjs format string to display the date in the input field.
 * @param granularity - The smallest unit displayed by the picker (e.g., 'second', 'minute', 'hour', 'day').
 * @param className - Optional object to override default styling for trigger, input, label, tooltip, and error.
 * @param defaultPopupValue - The default date and time shown when the calendar popup opens.
 * @param data - Data attributes for testing the trigger area. It does not enclose the popover; use dataCalendar to address the open calendar.
 * @param dataTrigger - Data attributes for testing the popover trigger.
 * @param dataCalendar - Data attributes for testing the calendar.
 * @param dataHours - Data attributes for testing the hours input.
 * @param dataMinutes - Data attributes for testing the minutes input.
 * @param dataSeconds - Data attributes for testing the seconds input.
 * @param dataNextMonth - Data attributes for testing the next month button.
 * @param dataPreviousMonth - Data attributes for testing the previous month button.
 * @param error - Error message to display.
 * @param hideError - Whether to hide the error message.
 * @param isTouched - Whether the picker has been interacted with.
 * @param label - The label for the picker.
 * @param labelType - The type of label to display ('small' or 'large').
 * @param align - The alignment of the label ('start', 'center', or 'end').
 * @param captionLayout - The layout of the calendar caption (dropdown or label).
 * @param required - Whether the label should indicate a required field.
 * @param tooltip - Tooltip content shown with the label.
 * @param locale - The DayPicker locale object for calendar labels; trigger formatting and time-control labels are configured separately.
 * @param weekStartsOn - The day the week starts on in the calendar.
 * @param showWeekNumber - Whether to show the week number in the calendar.
 * @param showOutsideDays - Whether to show days from adjacent months in the calendar.
 * @returns Date and time picker component with optional label, error display, and customizable granularity and formatting.
 */
const DateTimePicker = ({
  id,
  onBlur,
  resetKey,
  'aria-labelledby': externalLabel,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ariaLabel,
  timeLabels,
  locale = enUS,
  defaultPopupValue = new Date(new Date().setHours(0, 0, 0, 0)),
  value,
  onChange,
  onMonthChange,
  hourCycle = 24,
  disabled = false,
  displayFormat,
  granularity = 'second',
  placeholder = 'Pick a date',
  yearRange,
  error,
  hideError,
  isTouched,
  className,
  label,
  labelType = 'small',
  align = 'start',
  captionLayout = 'dropdown',
  required = false,
  tooltip,
  ref,
  data,
  ...props
}: DateTimePickerProps) => {
  const generatedId = React.useId()
  const navigationYears =
    typeof yearRange === 'number' &&
    Number.isFinite(yearRange) &&
    yearRange >= 0
      ? Math.min(100, Math.floor(yearRange))
      : undefined
  const currentYear = new Date().getFullYear()
  const inputId = id ?? generatedId
  const labelId = `${inputId}-label`
  const dateValueId = `${inputId}-date-value`
  const timeValueId = `${inputId}-time-value`
  const [open, setOpen] = React.useState(false)
  const openRef = React.useRef(false)
  const blurNotified = React.useRef(false)
  const notifyBlur = React.useCallback(() => {
    if (blurNotified.current) return
    blurNotified.current = true
    onBlur?.()
  }, [onBlur])
  React.useEffect(() => {
    if (!disabled || !openRef.current) return
    openRef.current = false
    setOpen(false)
    notifyBlur()
  }, [disabled, notifyBlur])
  const defaultPopupTimestamp = defaultPopupValue.getTime()
  const [month, setMonth] = React.useState<Date>(value ?? defaultPopupValue)
  const [displayDate, setDisplayDate] = React.useState<Date | undefined>(
    value ?? undefined
  )
  const useSplitTrigger = Boolean(
    displayDate && !displayFormat && granularity !== 'day'
  )
  const triggerDateLabel = displayDate
    ? dayjs(displayDate).format(
        useSplitTrigger ? 'DD.MM.YYYY' : (displayFormat ?? 'DD.MM.YYYY')
      )
    : placeholder
  const triggerTimeLabel = displayDate ? dayjs(displayDate).format('HH:mm') : ''

  /**
   * Makes sure display date updates when value change on
   * parent component
   */
  React.useEffect(() => {
    setDisplayDate(value)
    if (value) setMonth(value)
    else if (resetKey !== undefined) setMonth(new Date(defaultPopupTimestamp))
  }, [value, resetKey, defaultPopupTimestamp])

  const handleMonthChange = (nextMonth: Date | undefined) => {
    if (!nextMonth) return
    onMonthChange?.(nextMonth)
    setMonth(nextMonth)
  }

  const onSelect = (newDay?: Date) => {
    if (!newDay || disabled) {
      return
    }
    onChange?.(newDay)
    setMonth(newDay)
    setDisplayDate(newDay)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next && disabled) return
        if (next) blurNotified.current = false
        else if (openRef.current) notifyBlur()
        openRef.current = next
        setOpen(next)
      }}
    >
      <div
        className={twMerge(
          'flex w-[280px] flex-row',
          labelType === 'small' && 'flex-col',
          className?.trigger
        )}
        {...testAttrs(data)}
      >
        {label && (
          <FormLabel
            id={inputId}
            labelId={labelId}
            required={required}
            label={label}
            labelType={labelType}
            tooltip={tooltip}
            className={{
              label: className?.label,
              tooltip: className?.tooltip,
            }}
          />
        )}
        <div className="flex flex-row gap-2">
          <PopoverTrigger asChild disabled={disabled}>
            <Button
              id={inputId}
              aria-labelledby={
                externalLabel || label
                  ? [
                      externalLabel ?? labelId,
                      dateValueId,
                      useSplitTrigger && timeValueId,
                    ]
                      .filter(Boolean)
                      .join(' ')
                  : undefined
              }
              aria-describedby={describedBy}
              aria-invalid={invalid}
              onFocus={() => {
                blurNotified.current = false
              }}
              onBlur={() => {
                if (!openRef.current) notifyBlur()
              }}
              aria-label={
                !label && !externalLabel && ariaLabel
                  ? [
                      ariaLabel,
                      triggerDateLabel,
                      useSplitTrigger && triggerTimeLabel,
                    ]
                      .filter(Boolean)
                      .join(' ')
                  : undefined
              }
              variant="outline"
              type="button"
              disabled={disabled}
              className={cn(
                'border-control-border text-content hover:bg-surface-hover h-10 min-w-[220px] justify-start overflow-hidden rounded-md px-0 text-left text-sm font-normal',
                !displayDate && 'text-content-muted px-3',
                ((!!error && isTouched) ||
                  (invalid !== undefined &&
                    invalid !== false &&
                    invalid !== 'false')) && [
                  'border-destructive bg-destructive-background',
                  !displayDate && 'text-content-secondary',
                ],
                className?.input
              )}
              ref={ref}
              {...testAttrs(props.dataTrigger)}
            >
              <FontAwesomeIcon
                icon={faCalendar}
                className={cn(
                  'text-content-muted h-4 w-4',
                  displayDate ? 'mr-2.5 ml-3' : 'mr-2.5'
                )}
              />
              {displayDate ? (
                <>
                  <span id={dateValueId}>
                    {triggerDateLabel}
                    {useSplitTrigger ? ' ' : ''}
                  </span>
                  {useSplitTrigger && (
                    <>
                      <span
                        aria-hidden="true"
                        className="bg-control-border mx-3 h-10 w-px"
                      />
                      <Clock className="text-content-muted mr-2 h-4 w-4" />
                      <span
                        id={timeValueId}
                        className="pr-3 font-mono text-sm tabular-nums"
                      >
                        {triggerTimeLabel}
                      </span>
                    </>
                  )}
                </>
              ) : (
                <span id={dateValueId}>{triggerDateLabel}</span>
              )}
            </Button>
          </PopoverTrigger>
          {error && !hideError && isTouched && (
            <Tooltip
              tooltip={error}
              ariaLabel={error}
              delay={0}
              className={{
                tooltip: twMerge('text-sm', className?.error),
              }}
            >
              <FontAwesomeIcon
                icon={faCircleExclamation}
                className="text-destructive-text mr-1"
              />
            </Tooltip>
          )}
        </div>
      </div>
      <PopoverContent
        aria-labelledby={externalLabel ?? (label ? labelId : undefined)}
        aria-label={label ? undefined : (ariaLabel ?? placeholder)}
        className="w-auto border-none bg-transparent p-0 shadow-none"
        align={align}
      >
        <div
          className={cn(
            'max-h-(--radix-popover-content-available-height) w-fit overflow-y-auto rounded-lg shadow-lg',
            granularity !== 'day' && 'border-control-border bg-surface border'
          )}
        >
          <Calendar
            mode="single"
            {...(navigationYears !== undefined && {
              startMonth: new Date(currentYear - navigationYears, 0),
              endMonth: new Date(currentYear + navigationYears, 11),
            })}
            captionLayout={captionLayout}
            disabled={disabled}
            selected={displayDate}
            month={month}
            onSelect={(newDate) => {
              if (newDate) {
                const selectedTime = displayDate ?? defaultPopupValue
                newDate.setHours(
                  selectedTime.getHours(),
                  selectedTime.getMinutes(),
                  selectedTime.getSeconds()
                )
                onSelect(newDate)
              }
            }}
            onMonthChange={handleMonthChange}
            locale={locale}
            dataNextMonth={props.dataNextMonth}
            dataPreviousMonth={props.dataPreviousMonth}
            data={props.dataCalendar}
            className={cn(
              '[&_.rdp-weekday]:text-foreground [&_.rdp-weekday]:opacity-100',
              'shadow-none',
              granularity !== 'day' && 'rounded-none border-0'
            )}
            weekStartsOn={props.weekStartsOn}
            showWeekNumber={props.showWeekNumber}
            showOutsideDays={props.showOutsideDays}
          />
          {granularity !== 'day' && (
            <div className="border-control-border bg-surface border-t p-3">
              <TimePicker
                resetKey={resetKey}
                timeLabels={timeLabels}
                disabled={disabled}
                onChange={(value) => {
                  if (disabled) return
                  onChange?.(value)
                  setDisplayDate(value)
                  if (value) {
                    setMonth(value)
                  }
                }}
                date={displayDate ?? defaultPopupValue}
                hourCycle={hourCycle}
                granularity={granularity}
                dataHours={props.dataHours}
                dataMinutes={props.dataMinutes}
                dataSeconds={props.dataSeconds}
              />
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

DateTimePicker.displayName = 'DateTimePicker'

export { DateTimePicker, TimePicker, TimePickerInput }
export type { DateTimePickerProps, DateTimePickerRef, TimePickerType }
