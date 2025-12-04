// 1

const isDebugMode = () => {
  const env = process.env.NODE_ENV;
  console.log("Current NODE_ENV:", env);

  const isDebug = env === "development";
  console.log("isDebugMode:", isDebug);

  return isDebug;
};

// 2 Base

const encodeToBase64 = (...args) => {
  try {
    const allArgs = args.join(":");
    console.log("Encoding to Base64:", allArgs);

    return Buffer.from(allArgs, "utf-8").toString("base64");
  } catch (error) {
    console.error("Base64 encoding error:", error.message);
    throw error;
  }
};

// Hex

const encodeToHex = (...args) => {
  try {
    const allArgs = args.join(":");
    console.log("Encoding to Hex:", allArgs);

    return Buffer.from(allArgs, "utf-8").toString("hex");
  } catch (error) {
    console.error("Hex encoding error:", error.message);
    throw error;
  }
};

// decode Base64

const decodeFromBase64 = (base64String) => {
  try {
    console.log("Decoding from Base64:", base64String);

    return Buffer.from(base64String, "base64").toString("utf-8");
  } catch (error) {
    console.error("Base64 decoding error:", error.message);
    throw error;
  }
};

// decode Hex

const decodeFromHex = (hexString) => {
  try {
    console.log("Decoding from Hex:", hexString);

    return Buffer.from(hexString, "hex").toString("utf-8");
  } catch (error) {
    console.error("Hex decoding error:", error.message);
    throw error;
  }
};

// 3

const safeDecodeFromBase64 = (base64String) => {
  try {
    if (typeof base64String !== "string") {
      throw new Error("Invalid base64 string");
    }

    const decoded = Buffer.from(base64String, "base64").toString("utf8");
    console.log("Safe Base64 decoded:", decoded);

    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};

const safeDecodeFromHex = (hexString) => {
  try {
    if (typeof hexString !== "string") {
      throw new Error("Invalid hex string");
    }

    const decoded = Buffer.from(hexString, "hex").toString("utf8");
    console.log("Safe Hex decoded:", decoded);

    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};

const base64 = encodeToBase64("john@email.com", "123", "extraData");
console.log("Base64 Encoded:", base64);
console.log("--------------");
const hex = encodeToHex("john@email.com", "123", "extraData");
console.log("Hex Encoded:", hex);
console.log("--------------");

console.log("Base64 Decoded:", decodeFromBase64(base64));
console.log("--------------");
console.log("Hex Decoded:", decodeFromHex(hex));

console.log("Safe Base64:", safeDecodeFromBase64(base64));
console.log("--------------");
console.log("Safe Hex:", safeDecodeFromHex(hex));
