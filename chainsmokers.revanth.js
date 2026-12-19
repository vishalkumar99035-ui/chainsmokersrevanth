function sendTicketEmail() {
  var recipient = "revanthbellam.5@gmail.com";
  var subject = "Booking Confirmed - Sunburn Arena ft. The Chainsmokers";
  var ticketUrl = "https://YOUR_USERNAME.github.io/YOUR_REPO/"; // <-- Replace with your GitHub Pages URL
  var posterUrl = "https://YOUR_USERNAME.github.io/YOUR_REPO/poster.jpg"; // <-- Upload the poster image to your repo as poster.jpg

  var htmlBody = `
  <!DOCTYPE html>
  <html>
  <body style="margin:0; padding:0; background-color:#141417; font-family:Arial, Helvetica, sans-serif;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#141417; padding:20px 0;">
      <tr>
        <td align="center">
          <table width="440" border="0" cellspacing="0" cellpadding="0" style="width:100%; max-width:440px; background-color:#1f2024; border:1px solid #2e2f36; border-radius:12px; overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td style="background-color:#191a1e; padding:14px 18px; border-bottom:1px solid #2e2f36;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="font-size:19px; font-weight:800; color:#ffffff;">
                      book<span style="background-color:#eb4e62; color:#ffffff; padding:1px 4px; border-radius:3px;">my</span>show
                    </td>
                    <td align="right" style="font-size:11px; font-weight:700; color:#4ade80; text-transform:uppercase;">
                      Confirmed
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Poster Banner -->
            <tr>
              <td style="padding:0; background-color:#000000;">
                <img src="${posterUrl}" alt="Sunburn Arena ft. The Chainsmokers - Bengaluru" style="display:block; width:100%; max-width:440px; height:auto; border:0;" />
              </td>
            </tr>

            <!-- Event Summary -->
            <tr>
              <td style="padding:18px;">
                <div style="font-size:17px; font-weight:700; color:#ffffff; line-height:1.35; margin-bottom:6px;">
                  Sunburn Arena ft. The Chainsmokers
                </div>
                <div style="font-size:12px; color:#9ca3af; margin-bottom:14px;">
                  NICE Grounds, Bengaluru, Karnataka 560073
                </div>

                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom:4px;">
                  <tr>
                    <td style="font-size:11px; color:#9ca3af; padding-bottom:2px;">Date &amp; Time</td>
                  </tr>
                  <tr>
                    <td style="font-size:13px; font-weight:600; color:#ffffff; line-height:1.4;">
                      Sun, 20 Dec, 2026 &bull; 4:00 PM - 10:00 PM IST
                    </td>
                  </tr>
                </table>

                <!-- Section, Tickets & Price -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top:16px; border-top:1px solid #2e2f36; padding-top:14px;">
                  <tr>
                    <td width="35%" valign="top" style="font-size:12px; padding-right:8px;">
                      <div style="color:#9ca3af; font-size:11px; margin-bottom:3px;">Section / Stand</div>
                      <div style="color:#ffffff; font-weight:600; line-height:1.35;">GA</div>
                    </td>
                    <td width="35%" valign="top" style="font-size:12px; padding-right:8px;">
                      <div style="color:#9ca3af; font-size:11px; margin-bottom:3px;">Tickets</div>
                      <div style="color:#ffffff; font-weight:600; line-height:1.35;">3 Tickets</div>
                    </td>
                    <td width="30%" valign="top" style="font-size:12px;">
                      <div style="color:#9ca3af; font-size:11px; margin-bottom:3px;">Total Price</div>
                      <div style="color:#ffffff; font-weight:600; line-height:1.35;">Rs. 6,000</div>
                    </td>
                  </tr>
                </table>

                <!-- Button -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top:20px;">
                  <tr>
                    <td align="center" style="background-color:#eb4e62; border-radius:8px;">
                      <a href="${ticketUrl}" target="_blank" style="display:block; padding:13px 16px; font-size:14px; font-weight:700; color:#ffffff; text-decoration:none;">
                        View Ticket Details
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Delivery Address -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top:18px; background-color:#18191c; border:1px solid #2e2f36; border-radius:8px;">
                  <tr>
                    <td style="padding:12px 14px; font-size:12px; line-height:1.45;">
                      <div style="color:#9ca3af; font-size:11px; margin-bottom:4px;">Address for delivery ( Home )</div>
                      <div style="color:#e4e4e7;">
                        Revanth B<br/>
                        BSF campus, govindhapura<br/>
                        560001<br/>
                        Phone: 9972917835
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>`;

  GmailApp.sendEmail(recipient, subject, "View your ticket here: " + ticketUrl, {
    htmlBody: htmlBody
  });
}