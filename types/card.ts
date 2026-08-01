export type BusinessCardData = {
  id: string;
  customerName: string;
  customerRole?: string;
  customerAvatar?: string;
  businessName: string;
  businessLogo?: string;
  membershipId: string;
  joinDate: string;
  expireDate: string;
  themeId: string;
  location: string;
  status: "ACTIVE" | "EXPIRED" | "SUSPENDED";
};