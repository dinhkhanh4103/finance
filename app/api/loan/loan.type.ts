export type paramCreateLoanInformation = {
  time_loan: number
  loan_amount: number
  type?: number
}

export type responseCreateLoanInformation = {
  updatedLoanInfo: {
    id?: number
    user_id?: number
    interest_rate?: string
    time_loan?: number
    loan_amount?: number
    payment_per_period?: number
    total_payment?: number
    total_profit?: number
    is_check?: number
    status?: number
    deleted?: number
    created_date?: string
    updated_by?: string
  }
}

export type paramCreateBorrowerInformation = paramCreateBorrowerInformationQuick &
  paramCreateBorrowerInformationOnline

export type paramCreateBorrowerInformationQuick = {
  address_id?: number
  full_name?: string
  front_photo?: string
  back_side_photo?: string
  citizen_identification?: string
  date_range?: string
  issued_by?: string
  loan_purpose?: number
  form_receiving_money?: number
  type?: number
  bank_id?: number
  bank_account_name?: string
  account_name?: string
  career_id?: number
}

export type paramCreateBorrowerInformationOnline = {
  address_id?: number
  career_id?: number
  full_name?: string
  citizen_identification?: string
  name_company?: string
  address_company?: string
  average_income?: number
  contact_person_name_1?: string
  contact_person_name_2?: string
  relationship_1?: number
  relationship_2?: number
  contact_person_phone_number_1?: string
  contact_person_phone_number_2?: string
  image_proof_of_residence?: string
  image_financial_documents?: string
  loan_purpose?: number
  form_receiving_money?: number
  front_photo?: string
  back_side_photo?: string
  issued_by?: string
  date_range?: string
  type: number
}

export type responseCreateBorrowInformation = {
  data: {
    id: number
    loan_application_id: number
  }
}

export type ResponseLoanHistory = {
  id: number
  code_transaction: string
  status: number
  updated_date: string
  deleted: number
  user: {
    id: number
    full_name: string
    avatar: string
  }
  loan_information: {
    time_loan: number
    loan_amount: number
  }
}

export type ResponseLoanDetail = {
  id: number
  user_id: number
  order_id: number
  borrower_information_id: number
  loan_information_id: number
  application_date: string
  end_date: string
  code_transaction: string
  is_pay: number
  status: number
  deleted: number
  created_date: string
  created_by: string
  updated_by: string
  updated_date: string
  user: {
    id: number
    full_name: string
    avatar: string
  }
  borrower_information: BorrowerInformation
  loan_information: LoanInformation
}

export type BorrowerInformation = {
  id: number
  user_id: number
  address_id: number
  career_id: number
  full_name: string
  citizen_identification: string
  name_company: string
  address_company: string
  average_income: number
  contact_person_name_1: string
  relationship_1: number
  contact_person_phone_number_1: string
  contact_person_name_2: string
  relationship_2: number
  contact_person_phone_number_2: string
  image_proof_of_residence: string
  image_financial_documents: string
  date_range: string
  issued_by: string
  front_photo: string
  back_side_photo: string
  loan_purpose: number
  form_receiving_money: number
  type: number
  status: number
  deleted: number
  created_date: string
  updated_date: string
  career: {
    id: number
    name: string
  }
}

export type LoanInformation = {
  id: number
  user_id: number
  time_loan: number
  loan_amount: number
  total_profit: number
  total_payment: number
  payment_per_period: number
}

export interface FundTypeInvestor {
  id: number
  loan_application_id: number
  amount_money: number
  interest_rate: string
  profit: number
  type: number
  status: number
  deleted: number
  created_date: Date
  created_by: null
  updated_by: null
  updated_date: Date
  user: {
    id: number
    full_name: string
    avatar: string
  }
  investor: {
    id: number
    full_name: string
  }
  loan_application: {
    id: number
    code_transaction: string
    status: number
    updated_date: Date
    deleted: number
    application_date: Date
    end_date: Date
    is_pay: number
    borrower_information: {
      id: number
      user_id: number
      address_id: number
      career_id: null
      bank_id: number
      full_name: string
      citizen_identification: string
      name_company: null
      address_company: null
      average_income: null
      contact_person_name_1: string
      relationship_1: number
      contact_person_phone_number_1: string
      contact_person_name_2: string
      relationship_2: number
      contact_person_phone_number_2: string
      image_proof_of_residence: null
      image_financial_documents: null
      bank_account_number: null
      account_name: string
      date_range: Date
      issued_by: string
      front_photo: string
      back_side_photo: string
      loan_purpose: number
      form_receiving_money: number
      type: number
      status: number
      deleted: number
      created_date: Date
      updated_date: Date
      career: null
    }
    loan_information: {
      id: number
      user_id: number
      time_loan: number
      loan_amount: number
      total_profit: number
      total_payment: number
      payment_per_period: number
    }
  }
}
