import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const makeCall = async (number) => {
  return client.calls.create({
    url: "http://demo.twilio.com/docs/voice.xml",
    to: number,
    from: process.env.TWILIO_PHONE
  });
};
