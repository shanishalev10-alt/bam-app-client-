export interface SighnInUserInfo {
  email: string;
  password: string;
}

export interface StoredUserInfo {
  id: string;
  personalNumber: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface SignUpUserInfo extends SighnInUserInfo {
  password: string;
  personalNumber: string;
}

export interface BamRequestInfo {
  type: string;
  owner: string;
  details?: string;
}

export interface FilterOptions {
  sortBy?: string;
  limit?: number;
  skip?: number;
  startDate?: Date;
  endDate?: Date;
  type?: "השחרה" | "אישור כניסה" | "קידוד חוגר" | "חתימת טופס שוס";
  status?: "פתוח" | "סגור";
  approved?: boolean;
  ownerNumber?: number;
}

export interface IRequest {
  id: string;
  type: string;
  owner: string;
  details?: string;
  date: Date;
  status: "פתוח" | "סגור";
  approved?: boolean;
  refusalReason?: string;
}

export interface IRequestInfo {
  owner: StoredUserInfo;
  request: {
    id: string;
    type: string;
    details?: string;
    date: Date;
    status: "פתוח" | "סגור";
    approved?: boolean;
    refusalReason?: string;
  };
}
