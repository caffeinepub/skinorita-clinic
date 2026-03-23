import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    name: string;
    createdAt: Time;
    email: string;
    message: string;
}
export interface Appointment {
    service: string;
    name: string;
    createdAt: Time;
    email: string;
    message: string;
    preferredDate: Time;
    preferredTime: string;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    bookAppointment(name: string, phone: string, email: string, service: string, preferredDate: Time, preferredTime: string, message: string): Promise<void>;
    getAllAppointments(): Promise<Array<Appointment>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAppointment(id: string): Promise<Appointment>;
    getContactMessage(id: string): Promise<ContactMessage>;
    submitContactMessage(name: string, email: string, message: string): Promise<void>;
}
