# Oracle Fusion PPM - Project Budget Snapshot Dashboard

A comprehensive dashboard for retrieving and displaying project budget snapshots from Oracle Fusion Project Portfolio Management (PPM) using REST API integration.

## 🎯 Overview

This dashboard provides a user-friendly interface to query Oracle Fusion Cloud PPM and display detailed project budget information including:

- **Project Details**: Name, Number, Business Unit, Project ID
- **Budget Versions**: Multiple versions with status indicators (Approved, Working, Submitted)
- **Team Members**: Project manager and team with roles
- **Cost Summary**: Total cost with currency formatting

## 📋 Features

### ✅ Core Functionality
- **Flexible Search**: Search by Project Name or Project Number
- **Comprehensive Data Display**: Shows all key budget snapshot fields
- **Status Badges**: Color-coded status indicators
  - 🟢 **Green** = Approved
  - 🔵 **Blue** = Working
  - 🟡 **Amber** = Submitted
- **Team Visualization**: Displays project manager and team members with roles
- **Cost Formatting**: Automatic currency formatting based on project currency

### ✅ API Integration
- **REST API Endpoint**: `/fscmRestApi/resources/11.13.18.05/projectBudgets`
- **Authentication**: Basic Authentication (username/password)
- **Required Headers**: 
  - `Authorization: Basic <credentials>`
  - `Content-Type: application/json`
  - `Accept: application/json`
  - `REST-Framework-Version: 1`
- **Query Parameters**:
  - `q`: Filter by ProjectName or ProjectNumber
  - `fields`: Specific fields to retrieve
  - `totalResults=true`
  - `limit=50`
  - `orderBy`: Sort by version number descending

### ✅ Error Handling
- **No Results**: "No budget data found for the given project. Please verify the project name or number and your access permissions."
- **HTTP 401**: "Authentication failed. Please check your Oracle Fusion credentials."
- **HTTP 403**: "Access denied. You may not have the required PPM roles (e.g. Project Manager, Budget Analyst)."
- **Other Errors**: Detailed error messages with HTTP status codes

### ✅ Export Options
- **Download JSON**: Export complete data snapshot
- **Print Dashboard**: Print-friendly layout

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Oracle Fusion Cloud instance access
- Valid credentials with PPM access
- Required roles: Project Manager, Budget Analyst, or equivalent

### Installation

1. **Download the files** to your local machine:
   ```
   oracle-fusion-ppm-dashboard/
   ├── index.html
   ├── script.js
   ├── styles.css
   └── README.md
   ```

2. **Open `index.html`** in your web browser
   - Double-click the file, or
   - Right-click → "Open with" → your browser

3. **No server required!** This is a pure client-side application.

## 📖 Usage Guide

### Step 1: Configure Connection

1. **Oracle Fusion Instance URL**
   - Enter your instance base URL
   - Example: `https://your-instance.oraclecloud.com`
   - ⚠️ Do NOT include the API path, just the base domain

2. **Username**
   - Your Oracle Cloud username
   - Example: `john.doe@company.com`

3. **Password**
   - Your Oracle Cloud password
   - Credentials are sent securely via HTTPS

### Step 2: Search for Project

1. **Select Search Type**
   - **Project Name**: Search by project name (exact match)
   - **Project Number**: Search by project number (exact match)

2. **Enter Search Value**
   - Type the project name or number
   - Examples:
     - Project Name: `Construction Project 2024`
     - Project Number: `PRJ-2024-001`

### Step 3: View Dashboard

Click **"Get Budget Snapshot"** to retrieve and display:

#### 📋 Project Details Card
- Project Name
- Project Number
- Business Unit
- Project ID

#### 💰 Budget Versions Card
- Table showing all budget versions
- Columns:
  - Version Name
  - Version Number
  - Status (with color-coded badges)
  - Financial Plan Type
  - Locked status
  - Locked By user

#### 👥 Team Members Card
- Project Manager (marked as Primary)
- Team members with roles
- Resource names and roles

#### 💵 Cost Summary Card
- Total Cost (formatted as currency)
- Currency Code

### Step 4: Export Data

- **Download JSON**: Save complete data snapshot
- **Print Dashboard**: Generate print-friendly version

## 🔧 API Details

### Endpoints Used

1. **Projects API** (for search)
   ```
   GET /fscmRestApi/resources/11.13.18.05/projects
   ```

2. **Project Budgets API** (main endpoint)
   ```
   GET /fscmRestApi/resources/11.13.18.05/projectBudgets
   ```

3. **Project Resources API** (for team members)
   ```
   GET /fscmRestApi/resources/11.13.18.05/projectResources
   ```

### Query Examples

**Search by Project Name:**
```
?q=ProjectName="Construction Project 2024"
&fields=PlanVersionId,PlanVersionName,PlanVersionNumber,PlanVersionStatus,PlanningAmounts,LockedFlag,LockedBy,ProjectId,ProjectName,ProjectNumber,FinancialPlanType,TotalCost,CurrencyCode
&totalResults=true
&limit=50
&orderBy=PlanVersionNumber:desc
```

**Search by Project Number:**
```
?q=ProjectNumber="PRJ-2024-001"
&fields=PlanVersionId,PlanVersionName,PlanVersionNumber,PlanVersionStatus,PlanningAmounts,LockedFlag,LockedBy,ProjectId,ProjectName,ProjectNumber,FinancialPlanType,TotalCost,CurrencyCode
&totalResults=true
&limit=50
&orderBy=PlanVersionNumber:desc
```

### Response Structure

```json
{
  "items": [
    {
      "PlanVersionId": 300000123456789,
      "PlanVersionName": "Budget V1",
      "PlanVersionNumber": 1,
      "PlanVersionStatus": "Approved",
      "FinancialPlanType": "Cost Budget",
      "LockedFlag": false,
      "LockedBy": null,
      "ProjectId": 300000046731247,
      "ProjectName": "Construction Project 2024",
      "ProjectNumber": "PRJ-2024-001",
      "TotalCost": 1250000.00,
      "CurrencyCode": "USD"
    }
  ],
  "count": 1,
  "hasMore": false,
  "limit": 50,
  "offset": 0
}
```

## 🔒 Security Considerations

### ⚠️ Important Security Notes

1. **CORS Issues**
   - This application makes direct API calls from the browser
   - You may encounter CORS errors if your Oracle instance doesn't allow browser requests
   - **Solution**: Use a backend proxy server for production

2. **Credentials**
   - Credentials are sent using Basic Authentication
   - Always use HTTPS URLs to ensure encrypted communication
   - Credentials are NOT stored or logged by this application

3. **Production Deployment**
   - For production use, consider:
     - Backend proxy server to handle API calls
     - OAuth 2.0 Bearer token authentication
     - Environment variables for configuration
     - Request logging and monitoring
     - Rate limiting and caching

4. **Access Control**
   - Ensure users have appropriate PPM roles
   - Required roles: Project Manager, Budget Analyst, or equivalent
   - Test with least-privilege accounts

## 🐛 Troubleshooting

### CORS Errors

**Symptom**: Browser console shows CORS-related errors

**Solutions**:
1. **Development**: Use browser extension like "CORS Unblock" (⚠️ dev only)
2. **Recommended**: Create a backend proxy server
3. **Enterprise**: Contact Oracle Cloud admin to enable CORS

### Authentication Errors (401)

**Possible Causes**:
- Incorrect username or password
- Account locked or expired
- MFA required but not provided

**Solutions**:
- Verify credentials are correct
- Check account status in Oracle Cloud
- Contact your Oracle administrator

### Access Denied (403)

**Possible Causes**:
- Missing required PPM roles
- Insufficient permissions for specific projects
- Data security policies restricting access

**Solutions**:
- Request Project Manager or Budget Analyst role
- Verify project access permissions
- Contact your Oracle administrator

### No Results Found

**Possible Causes**:
- Project name/number doesn't exist
- Typo in search value
- Project has no budget versions
- Insufficient permissions

**Solutions**:
- Verify project name/number in Oracle Cloud
- Check spelling and exact match
- Ensure project has budget versions created
- Verify you have access to the project

### Team Members Not Loading

**Note**: Team member data is optional and may not be available for all projects.

**Possible Causes**:
- Project has no assigned resources
- Insufficient permissions for Resources API
- API endpoint not accessible

**Solutions**:
- Verify project has team members assigned
- Check permissions for Project Resources API
- Dashboard will still display other data if team fetch fails

## 📊 Dashboard Components

### Status Badge Colors

| Status | Color | Badge |
|--------|-------|-------|
| Approved | Green | ✓ Approved |
| Working | Blue | ⚙️ Working |
| Submitted | Amber | ⏳ Submitted |
| Other | Gray | Status text |

### Currency Formatting

- Automatically formats based on project currency code
- Examples:
  - USD: $1,250,000.00
  - EUR: €1.250.000,00
  - GBP: £1,250,000.00

### Responsive Design

- **Desktop**: Full multi-column layout
- **Tablet**: Adaptive grid layout
- **Mobile**: Single-column stacked layout
- **Print**: Optimized print layout

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |

## 📝 Example Use Cases

### Use Case 1: Review Current Budget Status
1. Search for project by name
2. View all budget versions
3. Identify approved version
4. Check total cost

### Use Case 2: Audit Budget Versions
1. Search for project by number
2. Review all versions in table
3. Check locked status
4. Identify who locked each version

### Use Case 3: Team Review
1. Search for project
2. View team members
3. Identify project manager
4. Review team roles

### Use Case 4: Export for Reporting
1. Search for project
2. Review dashboard data
3. Download JSON for further analysis
4. Or print dashboard for meetings

## 🔄 Integration with IBM BOB

This dashboard is designed to be embedded in IBM BOB as a REST API integration component.

### Configuration in IBM BOB

1. **Base URL**: Set as configurable parameter
2. **Authentication**: Use IBM BOB's credential management
3. **API Calls**: Proxy through IBM BOB backend
4. **Error Handling**: Map to IBM BOB error framework

### OAuth 2.0 Bearer Token Support

To use OAuth 2.0 instead of Basic Authentication:

1. Modify `script.js` authentication header:
   ```javascript
   const authHeader = 'Bearer ' + oauthToken;
   ```

2. Remove username/password fields from HTML

3. Add token input or retrieve from IBM BOB context

## 📚 Additional Resources

- [Oracle Fusion Cloud PPM REST API Documentation](https://docs.oracle.com/en/cloud/saas/project-management/25d/fapap/)
- [Oracle REST API Best Practices](https://docs.oracle.com/en/cloud/saas/project-management/25d/fapap/rest-api-best-practices.html)
- [Oracle Cloud Security Guide](https://docs.oracle.com/en/cloud/saas/project-management/security/)

## 📄 License

This is a sample application for educational and development purposes.

## 🤝 Support

For issues or questions:
- Oracle API: Contact Oracle Support or your Oracle Cloud administrator
- Dashboard: Review this README and troubleshooting section
- IBM BOB Integration: Contact your IBM BOB administrator

## 📅 Version History

- **v1.0.0** (2026-05-17): Initial release
  - Project search by name or number
  - Budget versions display with status badges
  - Team members visualization
  - Cost summary with currency formatting
  - Export and print functionality
  - Comprehensive error handling
  - Responsive design

---

**Built for IBM BOB | Oracle Fusion Cloud PPM Integration**