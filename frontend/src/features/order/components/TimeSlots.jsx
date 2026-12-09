export function TimeSlots({ value, onChange }) {
  const timeSlots = [
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM',
    '8:00 PM',
    '9:00 PM',
    '10:00 PM',
    '11:00 PM',
    '12:00 AM',
  ]

  return (
    <div className="slots">
      {timeSlots.map((timeSlot) => (
        <button
          type="button"
          key={timeSlot}
          className={value === timeSlot ? 'active' : ''}
          onClick={() => onChange(timeSlot)}
        >
          {timeSlot}
        </button>
      ))}
    </div>
  )
}