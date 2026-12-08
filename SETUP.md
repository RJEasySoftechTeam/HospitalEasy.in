# www.hospitaleasy.in - setup

ASP.NET Core MVC (.NET 8). Source: `E:\Office Work\2026\HospitalEasyWebAppication`
(copied from `\\RJESPL5\Shared Folder\Nikhil\2026\Shared\Dec\4\HospitalEasyWebAppication`).

## Without a database (current setup)
The site runs with `ConnectionStrings:WebsiteDb` empty. Then:
- Contact / Demo / Career form and "Get Updates" are sent to hms.hospitaleasy@gmail.com by email only.
- `/Admin` only shows "database is not connected yet".
Only `Smtp:Password` is needed. Connect the database later and the same build starts saving enquiries.

## Database (SQL Server) - later
| Step | Script | Where / who |
|---|---|---|
| 1 | `SQL/00_RunInSSMS_AsAdmin.sql` | SSMS, as **sa**. Creates `HospitalEasyWebsite_Db` and makes login `hospitaleasy` db_owner of it. |
| 2 | `SQL/02_Tables_Procedures.sql` | Dev: `powershell -File Tools\run-sql.ps1 -File SQL\02_Tables_Procedures.sql`. Live: SSMS. |

Objects: `tbl_WebEnquiry`, `tbl_WebSubscriber`,
`usp_WebEnquiry_Insert`, `usp_WebEnquiry_SetEmailSent`, `usp_WebEnquiry_List`, `usp_WebEnquiry_MarkRead`,
`usp_WebSubscriber_Insert`, `usp_WebSubscriber_List`. Rollbacks: `SQL/Rollback_DoNotRun/`.

## Settings (`appsettings.json` on the live server)
- `ConnectionStrings:WebsiteDb` - connection to `HospitalEasyWebsite_Db`.
- `Smtp:Password` - Gmail **App Password** of hms.hospitaleasy@gmail.com. Empty = no emails (enquiries are still saved).
- `Admin:Password` - password for `/Admin` (enquiry list). Empty = admin locked.

Local development keeps these in `dotnet user-secrets` (not in the project files).

## Forms
- Contact / Request Demo / Career form: saved to `tbl_WebEnquiry` first, then emailed to the office + thank-you mail to the visitor.
  Spam guard: hidden field + max 5 entries per IP in 10 minutes.
- "Get Updates" box: saved to `tbl_WebSubscriber`.
- Read them at `https://www.hospitaleasy.in/Admin`.

## Publish
`dotnet publish -c Release -o "E:\Office Work\2026\HospitalEasyWebAppication_Publish"`
Upload that folder to the hosting, then fill the three settings above in its `appsettings.json`.
