/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  imageUrl: string;
  location: string;
  highlights?: string[];
  interestTitle?: string;
  interestText?: string;
  disclaimer?: string;
  link?: string;
}

export interface EthosItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export type OpportunityType =
  | 'Business Financing'
  | 'Private Lending'
  | 'Real Estate'
  | 'MSP/Technology'
  | 'Other Investment'
  | 'Advisory/Consulting';

export interface InquiryInput {
  name: string;
  company: string;
  email: string;
  opportunityType: OpportunityType;
  message: string;
  /**
   * Optional structured rows (label → value) appended to the notification
   * email. Used by the private lending application for the deal specifics.
   */
  details?: Record<string, string>;
}

export interface InquiryResponse {
  success: boolean;
  message: string;
}
