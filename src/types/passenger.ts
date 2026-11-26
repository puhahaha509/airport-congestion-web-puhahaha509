export type SelectDate = '0' | '1'

export type PassengerNoticeItem = {
  adate: string
  atime: string
  t1eg1: string
  t1eg2: string
  t1eg3: string
  t1eg4: string
  t1egsum1: string
  t1dg1: string
  t1dg2: string
  t1dg3: string
  t1dg4: string
  t1dg5: string
  t1dg6: string
  t1dgsum1: string
  t2eg1: string
  t2eg2: string
  t2egsum1: string
  t2dg1: string
  t2dg2: string
  t2dgsum2: string
  tmp1: string
  tmp2: string
}

export type PassengerNoticeResponse = {
  response: {
    header: {
      resultCode: string
      resultMsg: string
    }
    body: {
      items: PassengerNoticeItem[]
      totalCount: string | number
    }
  }
}

export type SlotSelection = {
  selectDate: SelectDate
  atime: string
  label: string
}

export type FieldOption = {
  key: keyof PassengerNoticeItem
  label: string
}

export type CongestionLevel = {
  label: string
  className: string
}

export type DayBounds = {
  min: string
  max: string
  todayKey: string
  tomorrowKey: string
}
