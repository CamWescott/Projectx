export interface ProspectInfo {
  name: string;
  title?: string;
  company?: string;
  industry?: string;
  bio?: string;
  recentActivity?: string[];
  skills?: string[];
  url: string;
}

export interface GeneratedEmail {
  id: number;
  type: "initial" | "follow_up_1" | "follow_up_2" | "follow_up_3" | "breakup";
  subject: string;
  body: string;
  sendDay: number; // day offset from initial send
  variation?: string; // "A" | "B" for A/B variants
}

export interface SubjectLineVariant {
  emailId: number;
  variantA: string;
  variantB: string;
}

export interface EmailSequence {
  prospectInfo: ProspectInfo;
  emails: GeneratedEmail[];
  subjectLines: SubjectLineVariant[];
}

export interface GenerateRequest {
  prospectUrl: string;
  senderName?: string;
  senderCompany?: string;
  senderValue?: string; // what value do you offer
  tone?: "professional" | "casual" | "bold";
}

export type Plan = "free" | "starter" | "pro";

export const PLAN_LIMITS: Record<Plan, number> = {
  free: 5,
  starter: 50,
  pro: 999999, // unlimited
};
