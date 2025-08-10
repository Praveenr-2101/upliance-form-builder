export type FieldType = 
  | 'text' 
  | 'number' 
  | 'textarea' 
  | 'select' 
  | 'radio' 
  | 'checkbox' 
  | 'date';

export interface ValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  email?: boolean;
  passwordRule?: boolean; 
  format?: 'email' | 'password' | ''; 
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  defaultValue?: any;
  validations?: ValidationRules;
  options?: string[]; 
  isDerived?: boolean;
  parentFields?: string[];
  derivedFrom?: string[]; 
  derivedLogic?: string;
  formula?: string;
}

export interface FormSchema {
  id: string;
  name: string;
  createdAt: string;
  fields: Field[];
}


export interface Form {
  id: string;
  name: string;
  createdAt: number;
  fields: Field[];
}