import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";

actor {
  type Appointment = {
    name : Text;
    phone : Text;
    email : Text;
    service : Text;
    preferredDate : Time.Time;
    preferredTime : Text;
    message : Text;
    createdAt : Time.Time;
  };

  module Appointment {
    public func compare(appointment1 : Appointment, appointment2 : Appointment) : Order.Order {
      Int.compare(appointment1.createdAt, appointment2.createdAt);
    };
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    createdAt : Time.Time;
  };

  module ContactMessage {
    public func compare(message1 : ContactMessage, message2 : ContactMessage) : Order.Order {
      Int.compare(message1.createdAt, message2.createdAt);
    };
  };

  let appointments = Map.empty<Text, Appointment>();
  let contactMessages = Map.empty<Text, ContactMessage>();

  public shared ({ caller }) func bookAppointment(name : Text, phone : Text, email : Text, service : Text, preferredDate : Time.Time, preferredTime : Text, message : Text) : async () {
    let id = name.concat(phone).concat(service);
    let appointment : Appointment = {
      name;
      phone;
      email;
      service;
      preferredDate;
      preferredTime;
      message;
      createdAt = Time.now();
    };
    appointments.add(id, appointment);
  };

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let id = name.concat(email);
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
      createdAt = Time.now();
    };
    contactMessages.add(id, contactMessage);
  };

  public query ({ caller }) func getAppointment(id : Text) : async Appointment {
    switch (appointments.get(id)) {
      case (null) { Runtime.trap("Appointment does not exist.") };
      case (?appointment) { appointment };
    };
  };

  public query ({ caller }) func getAllAppointments() : async [Appointment] {
    appointments.values().toArray().sort();
  };

  public query ({ caller }) func getContactMessage(id : Text) : async ContactMessage {
    switch (contactMessages.get(id)) {
      case (null) { Runtime.trap("Contact message does not exist.") };
      case (?message) { message };
    };
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.values().toArray().sort();
  };
};
