// 1. Define common styles
const styles = {
  body: `font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;`,
  container: `max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);`,
  header: `text-align: center; padding: 20px 0; border-bottom: 1px solid #eeeeee;`,
  content: `padding: 20px; color: #333333; line-height: 1.6;`,
  button: `display: inline-block; padding: 12px 24px; background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px;`,
  buttonDanger: `display: inline-block; padding: 12px 24px; background-color: #dc3545; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px;`,
  otpBox: `font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #007bff; background-color: #e7f3ff; padding: 15px; border-radius: 5px; display: inline-block; margin: 20px 0; border: 1px dashed #007bff;`,
  footer: `text-align: center; padding-top: 20px; font-size: 12px; color: #999999;`,
};

// 2. Main Wrapper
const wrapLayout = (title, content, companyName) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>${title}</title>
    </head>
    <body style="${styles.body}">
        <div style="background-color: #f4f4f4; padding: 40px 0;">
            <div style="${styles.container}">
                <div style="${styles.header}">
                    <h2>${companyName}</h2>
                </div>
                <div style="${styles.content}">
                    ${content}
                </div>
                <div style="${styles.footer}">
                    <p>&copy; ${new Date().getFullYear()} ${companyName}. All rights reserved.</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    `;
};

// 3. Exported Functions (Converted to ES Modules)

export const welcomeEmail = (name, actionUrl, companyName) => {
  const title = `Welcome to ${companyName}`;
  const content = `
        <h3>Hi ${name},</h3>
        <p>We are thrilled to have you on board! Your account has been successfully created.</p>
        <p>Get started by exploring our platform:</p>
        <div style="text-align: center;">
            <a href="${actionUrl}" style="${styles.button}">Get Started</a>
        </div>
        <p>If you have any questions, feel free to reply to this email.</p>
    `;
  return wrapLayout(title, content, companyName);
};

export const otpEmail = (otp, companyName) => {
  const title = "OTP Verification";
  const content = `
        <h3>Verification Code</h3>
        <p>Please use the following OTP to verify your account.</p>
        <div style="text-align: center;">
            <div style="${styles.otpBox}">${otp}</div>
        </div>
        <p style="font-size: 14px; color: #666;">This code is valid for <strong>10 minutes</strong>.</p>
        <p style="font-size: 14px; color: #666;">If you did not request this, please ignore this email.</p>
    `;
  return wrapLayout(title, content, companyName);
};

export const resetPasswordEmail = (name, actionUrl, companyName) => {
  const title = "Reset Password Request";
  const content = `
        <h3>Hello ${name},</h3>
        <p>We received a request to reset your password.</p>
        <p>Click the button below to set a new password:</p>
        <div style="text-align: center;">
            <a href="${actionUrl}" style="${styles.buttonDanger}">Reset Password</a>
        </div>
        <p style="margin-top: 20px; font-size: 14px;">Or copy this link: <br> <a href="${actionUrl}" style="color: #007bff;">${actionUrl}</a></p>
        <p>If you didn't ask to reset your password, you can safely ignore this email.</p>
    `;
  return wrapLayout(title, content, companyName);
};

export const passwordResetSuccessEmail = (name, actionUrl, companyName) => {
  const title = "Password Reset Successful";
  const content = `
        <h3>Hello ${name},</h3>
        <p>Your password has been successfully reset.</p>
        <p>You can now log in with your new password.</p>
        <div style="text-align: center;">
            <a href="${actionUrl}" style="${styles.button}">Login Now</a>
        </div>
        <p>If you did not perform this action, please contact support immediately.</p>
    `;
  return wrapLayout(title, content, companyName);
};
