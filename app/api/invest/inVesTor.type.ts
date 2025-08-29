export type responseCreateInVesTor = {
  id: number | undefined
  full_name: string
  citizen_identification: number
  name_company: string
  address_company: string
  phone: string
  user: {
    avatar: string
    full_name: string
    id: number
  }
}

export type paramCreateInVestor = {
  full_name: string
  citizen_identification: number
  name_company: string
  address_company: string
  phone: string
}
