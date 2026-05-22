// Global variables
let budgetData = null;
let projectData = null;
let teamData = null;

// Form submission handler
document.getElementById('budgetForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetchProjectBudgetSnapshot();
});

// Main function to fetch project budget snapshot
async function fetchProjectBudgetSnapshot() {
    clearError();
    hideDashboard();
    showLoading('Initializing...');

    // Get form values
    const baseUrl = document.getElementById('baseUrl').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const searchType = document.getElementById('searchType').value;
    const searchValue = document.getElementById('searchValue').value.trim();

    if (!searchValue) {
        showError('Please enter a project name or number to search.');
        return;
    }

    try {
        const authHeader = 'Basic ' + btoa(username + ':' + password);

        // Step 1: Search for the project
        showLoading('Searching for project...');
        const project = await searchProject(baseUrl, authHeader, searchType, searchValue);

        if (!project) {
            hideLoading();
            showError(`No project found with ${searchType === 'projectName' ? 'name' : 'number'}: "${searchValue}". Please verify the project ${searchType === 'projectName' ? 'name' : 'number'} and your access permissions.`);
            return;
        }

        projectData = project;

        // Step 2: Fetch budget versions
        showLoading('Fetching budget versions...');
        const budgets = await fetchBudgetVersions(baseUrl, authHeader, project.ProjectId);

        if (!budgets || budgets.length === 0) {
            hideLoading();
            showError('No budget data found for the given project. Please verify the project has budget versions and your access permissions.');
            return;
        }

        budgetData = budgets;

        // Step 3: Fetch team members
        showLoading('Fetching team members...');
        const team = await fetchTeamMembers(baseUrl, authHeader, project.ProjectId);
        teamData = team;

        // Step 4: Fetch project costs (optional - won't fail if unavailable)
        showLoading('Fetching project costs...');
        let costs = [];
        try {
            costs = await fetchProjectCosts(baseUrl, authHeader, project.ProjectId);
        } catch (error) {
            console.warn('Could not fetch project costs, will use budget data:', error);
            costs = [];
        }

        // Step 5: Display the dashboard
        hideLoading();
        displayDashboard(project, budgets, team, costs);

    } catch (error) {
        hideLoading();
        handleError(error);
        console.error('Error fetching budget snapshot:', error);
    }
}

// Search for project by name or number
async function searchProject(baseUrl, authHeader, searchType, searchValue) {
    const projectApiPath = '/fscmRestApi/resources/11.13.18.05/projects';
    const params = new URLSearchParams();

    // Build query based on search type
    if (searchType === 'projectName') {
        params.append('q', `ProjectName="${searchValue}"`);
    } else {
        params.append('q', `ProjectNumber="${searchValue}"`);
        }
    
        // Don't specify fields - let API return all available fields
        params.append('limit', '1');

    const projectUrl = `${baseUrl}${projectApiPath}?${params.toString()}`;

    const response = await fetch(projectUrl, {
        method: 'GET',
        headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });

    if (!response.ok) {
        throw await createErrorFromResponse(response);
    }

    const data = await response.json();
    const projects = data.items || [];

    return projects.length > 0 ? projects[0] : null;
}

// Fetch budget versions for a project
async function fetchBudgetVersions(baseUrl, authHeader, projectId) {
    const budgetApiPath = '/fscmRestApi/resources/11.13.18.05/projectBudgets';
    const params = new URLSearchParams();

    params.append('q', `ProjectId=${projectId}`);
    // Don't specify fields - let API return all available fields
    params.append('totalResults', 'true');
    params.append('limit', '50');
    params.append('orderBy', 'PlanVersionNumber:desc');

    const budgetUrl = `${baseUrl}${budgetApiPath}?${params.toString()}`;

    const response = await fetch(budgetUrl, {
        method: 'GET',
        headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'REST-Framework-Version': '1'
        }
    });

    if (!response.ok) {
        throw await createErrorFromResponse(response);
    }

    const data = await response.json();
    console.log('Budget API response:', data);
    console.log('Budget items:', data.items);
    return data.items || [];
}

// Fetch team members for a project
async function fetchTeamMembers(baseUrl, authHeader, projectId) {
    // Use the correct project team members endpoint
    const teamMembersApiPath = `/fscmRestApi/resources/11.13.18.05/projects/${projectId}/child/ProjectTeamMembers`;
    const params = new URLSearchParams();

    // Don't specify fields - let API return all available fields
    params.append('limit', '100');

    const teamMembersUrl = `${baseUrl}${teamMembersApiPath}?${params.toString()}`;

    try {
        const response = await fetch(teamMembersUrl, {
            method: 'GET',
            headers: {
                'Authorization': authHeader,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            console.warn('Team members API not available (HTTP ' + response.status + '). This is optional - dashboard will display without team data.');
            return [];
        }

        const data = await response.json();
        console.log('Team members API response:', data);
        return data.items || [];
    } catch (error) {
        console.warn('Team members API not accessible. This is optional - dashboard will display without team data.');
        return [];
    }
}

// Fetch project costs
async function fetchProjectCosts(baseUrl, authHeader, projectId) {
    // Query projectCosts collection with filter for the project
    const projectCostsApiPath = '/fscmRestApi/resources/11.13.18.05/projectCosts';
    const params = new URLSearchParams();

    // Filter by ProjectId
    params.append('q', `ProjectId=${projectId}`);
    // Don't specify fields - let API return all available fields
    params.append('limit', '100');

    const projectCostsUrl = `${baseUrl}${projectCostsApiPath}?${params.toString()}`;

    try {
        const response = await fetch(projectCostsUrl, {
            method: 'GET',
            headers: {
                'Authorization': authHeader,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            console.warn('Project costs API not available (HTTP ' + response.status + '). Will use budget data for costs.');
            return [];
        }

        const data = await response.json();
        console.log('Project costs API response:', data);
        console.log('Project costs items:', data.items);
        return data.items || [];
    } catch (error) {
        console.warn('Project costs API not accessible. Will use budget data for costs.');
        return [];
    }
}

// Display the dashboard with all data
function displayDashboard(project, budgets, team, costs) {
    const dashboardContainer = document.getElementById('dashboardContainer');
    dashboardContainer.style.display = 'block';

    // Display project details - handle various possible field names
    document.getElementById('projectName').textContent = project.ProjectName || project.Name || '-';
    document.getElementById('projectNumber').textContent = project.ProjectNumber || project.Number || '-';
    document.getElementById('businessUnit').textContent = project.BusinessUnit || project.BusinessUnitName || project.LegalEntityName || project.OrganizationName || '-';
    document.getElementById('projectId').textContent = project.ProjectId || project.Id || '-';

    // Display budget versions
    displayBudgetVersions(budgets);

    // Display team members - pass the entire project object for more field options
    displayTeamMembers(team, project);

    // Display cost summary - pass costs data
    displayCostSummary(budgets, costs, project);
}

// Display budget versions in table
function displayBudgetVersions(budgets) {
    const tbody = document.getElementById('budgetVersionsBody');
    const versionCount = document.getElementById('versionCount');

    tbody.innerHTML = '';
    versionCount.textContent = `${budgets.length} version${budgets.length !== 1 ? 's' : ''}`;

    if (budgets.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="no-data">No budget versions found</td></tr>';
        return;
    }

    budgets.forEach(budget => {
        const row = document.createElement('tr');

        // Version Name
        const nameCell = document.createElement('td');
        nameCell.textContent = budget.PlanVersionName || '-';
        row.appendChild(nameCell);

        // Version Number
        const numberCell = document.createElement('td');
        numberCell.textContent = budget.PlanVersionNumber || '-';
        row.appendChild(numberCell);

        // Status with colored badge
        const statusCell = document.createElement('td');
        const statusBadge = createStatusBadge(budget.PlanVersionStatus);
        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // Financial Plan Type
        const typeCell = document.createElement('td');
        typeCell.textContent = budget.FinancialPlanType || '-';
        row.appendChild(typeCell);

        // Locked Flag
        const lockedCell = document.createElement('td');
        lockedCell.innerHTML = budget.LockedFlag ? '<span class="badge badge-warning">🔒 Yes</span>' : '<span class="badge badge-success">✓ No</span>';
        row.appendChild(lockedCell);

        // Locked By
        const lockedByCell = document.createElement('td');
        lockedByCell.textContent = budget.LockedBy || '-';
        row.appendChild(lockedByCell);

        tbody.appendChild(row);
    });
}

// Create status badge with appropriate color
function createStatusBadge(status) {
    const badge = document.createElement('span');
    badge.className = 'badge';

    if (!status) {
        badge.textContent = '-';
        badge.classList.add('badge-secondary');
        return badge;
    }

    const statusUpper = status.toUpperCase();

    if (statusUpper.includes('APPROVED') || statusUpper === 'APPROVED') {
        badge.classList.add('badge-success');
        badge.textContent = '✓ ' + status;
    } else if (statusUpper.includes('WORKING') || statusUpper === 'WORKING') {
        badge.classList.add('badge-info');
        badge.textContent = '⚙️ ' + status;
    } else if (statusUpper.includes('SUBMITTED') || statusUpper === 'SUBMITTED') {
        badge.classList.add('badge-warning');
        badge.textContent = '⏳ ' + status;
    } else {
        badge.classList.add('badge-secondary');
        badge.textContent = status;
    }

    return badge;
}

// Display team members
function displayTeamMembers(team, project) {
    const teamList = document.getElementById('teamMembersList');
    const teamCount = document.getElementById('teamCount');

    teamList.innerHTML = '';

    console.log('Team data received:', team);
    console.log('Project data:', project);

    // Add project manager first if available (handle various field names from project object)
    const members = [];
    const pmName = project?.OwningProjectManager ||
                   project?.ProjectManager ||
                   project?.ManagerName ||
                   project?.Manager ||
                   team?.[0]?.OwningProjectManager;
    
    if (pmName) {
        members.push({
            ResourceName: pmName,
            ResourceRole: 'Project Manager',
            PrimaryFlag: true
        });
    }

    // Add other team members
    if (team && team.length > 0) {
        team.forEach(member => {
            console.log('Processing team member:', member);
            
            // Get member name from various possible fields
            const memberName = member.ResourceName ||
                              member.PersonName ||
                              member.Name ||
                              member.FullName;
            
            // Get role from various possible fields
            const memberRole = member.ResourceRole ||
                              member.Role ||
                              member.ProjectRole ||
                              'Team Member';
            
            // Check if primary
            const isPrimary = member.PrimaryFlag === true ||
                            member.IsPrimary === true ||
                            member.Primary === true;
            
            // Avoid duplicating project manager
            if (!pmName || memberName !== pmName) {
                members.push({
                    ResourceName: memberName,
                    ResourceRole: memberRole,
                    PrimaryFlag: isPrimary
                });
            }
        });
    }

    console.log('Final members list:', members);
    teamCount.textContent = `${members.length} member${members.length !== 1 ? 's' : ''}`;

    if (members.length === 0) {
        teamList.innerHTML = '<p class="no-data">No team members found</p>';
        return;
    }

    members.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'team-member-card';

        const nameDiv = document.createElement('div');
        nameDiv.className = 'member-name';
        nameDiv.textContent = member.ResourceName || 'Unknown';
        if (member.PrimaryFlag) {
            const primaryBadge = document.createElement('span');
            primaryBadge.className = 'badge badge-primary';
            primaryBadge.textContent = 'Primary';
            nameDiv.appendChild(document.createTextNode(' '));
            nameDiv.appendChild(primaryBadge);
        }

        const roleDiv = document.createElement('div');
        roleDiv.className = 'member-role';
        roleDiv.textContent = member.ResourceRole || 'Team Member';

        memberCard.appendChild(nameDiv);
        memberCard.appendChild(roleDiv);
        teamList.appendChild(memberCard);
    });
}

// Display cost summary
function displayCostSummary(budgets, costs, project) {
    const totalCostElement = document.getElementById('totalCost');
    const currencyElement = document.getElementById('currency');

    let totalCost = 0;
    let currency = 'USD';

    console.log('=== COST SUMMARY DEBUG ===');
    console.log('Costs array:', costs);
    console.log('Costs length:', costs?.length);
    console.log('Budgets array:', budgets);
    console.log('Project object:', project);

    // Priority 1: Use project costs data if available
    if (costs && costs.length > 0) {
        console.log('Using project costs data...');
        console.log('First cost item:', costs[0]);
        console.log('All cost item keys:', Object.keys(costs[0]));
        
        // Sum up all costs using the correct Oracle Fusion field names
        totalCost = costs.reduce((sum, cost, index) => {
            console.log(`Cost item ${index}:`, cost);
            
            // Oracle Fusion uses these specific field names for costs
            const costAmount = cost.BurdenedCostInProjectCurrency ||
                              cost.BurdenedCostInTransactionCurrency ||
                              cost.BurdenedCostInProviderLedgerCurrency ||
                              cost.BurdenedCostInReceiverLedgerCurrency ||
                              cost.RawCostInProjectCurrency ||
                              cost.RawCostInTransactionCurrency ||
                              cost.BurdenedCost ||
                              cost.RawCost ||
                              cost.TotalCost ||
                              cost.Cost ||
                              cost.Amount ||
                              0;
            
            console.log(`  - Cost amount found: ${costAmount}`);
            return sum + costAmount;
        }, 0);

        // Get currency from first cost item or project
        const firstCost = costs[0];
        currency = firstCost?.ProjectCurrencyCode ||
                  firstCost?.TransactionCurrencyCode ||
                  firstCost?.CurrencyCode ||
                  firstCost?.Currency ||
                  project?.ProjectCurrencyCode ||
                  project?.CurrencyCode ||
                  'USD';
        
        console.log('Total cost from project costs:', totalCost, 'Currency:', currency);
    }
    // Priority 2: Fallback to budget data
    else if (budgets && budgets.length > 0) {
        console.log('Using budget data for costs (project costs not available)');
        
        // Get the most recent approved or current budget
        const currentBudget = budgets.find(b =>
            b.PlanVersionStatus && (
                b.PlanVersionStatus.toUpperCase().includes('APPROVED') ||
                b.PlanVersionStatus.toUpperCase().includes('CURRENT')
            )
        ) || budgets[0];

        console.log('Current budget object:', currentBudget);

        // Try various possible field names for cost
        totalCost = currentBudget.TotalCost ||
                   currentBudget.TotalBudgetCost ||
                   currentBudget.BudgetAmount ||
                   currentBudget.TotalAmount ||
                   currentBudget.Amount ||
                   0;
        
        // Try various possible field names for currency
        currency = currentBudget.CurrencyCode ||
                  currentBudget.Currency ||
                  currentBudget.ProjectCurrencyCode ||
                  project?.ProjectCurrencyCode ||
                  project?.CurrencyCode ||
                  'USD';

        console.log('Total cost from budget:', totalCost, 'Currency:', currency);
    }
    // Priority 3: Try to get from project object
    else if (project) {
        totalCost = project.TotalCost ||
                   project.ProjectCost ||
                   project.Cost ||
                   0;
        
        currency = project.ProjectCurrencyCode ||
                  project.CurrencyCode ||
                  project.Currency ||
                  'USD';
        
        console.log('Total cost from project:', totalCost, 'Currency:', currency);
    }

    // Format currency
    try {
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        totalCostElement.textContent = formatter.format(totalCost);
    } catch (error) {
        // Fallback if currency code is invalid
        totalCostElement.textContent = `${totalCost.toFixed(2)}`;
    }
    
    currencyElement.textContent = currency;
}

// Error handling
async function createErrorFromResponse(response) {
    const errorText = await response.text();
    let errorMessage = '';

    if (response.status === 401) {
        errorMessage = 'Authentication failed. Please check your Oracle Fusion credentials.';
    } else if (response.status === 403) {
        errorMessage = 'Access denied. You may not have the required PPM roles (e.g. Project Manager, Budget Analyst).';
    } else {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        try {
            const errorJson = JSON.parse(errorText);
            if (errorJson.detail) {
                errorMessage += '\n\n' + errorJson.detail;
            } else {
                errorMessage += '\n\n' + JSON.stringify(errorJson, null, 2);
            }
        } catch {
            if (errorText) {
                errorMessage += '\n\n' + errorText;
            }
        }
    }

    return new Error(errorMessage);
}

function handleError(error) {
    showError(error.message);
}

// UI Helper Functions
function showLoading(message) {
    const loadingIndicator = document.getElementById('loadingIndicator');
    const loadingMessage = document.getElementById('loadingMessage');
    loadingMessage.textContent = message;
    loadingIndicator.style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingIndicator').style.display = 'none';
}

function showError(message) {
    const errorContainer = document.getElementById('errorContainer');
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorContainer.style.display = 'block';
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearError() {
    document.getElementById('errorContainer').style.display = 'none';
}

function hideDashboard() {
    document.getElementById('dashboardContainer').style.display = 'none';
}

function clearForm() {
    document.getElementById('budgetForm').reset();
    hideDashboard();
    clearError();
    budgetData = null;
    projectData = null;
    teamData = null;
}

// Export functions
function downloadJSON() {
    if (!budgetData || !projectData) return;

    const exportData = {
        project: projectData,
        budgets: budgetData,
        team: teamData,
        exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `project-budget-snapshot-${projectData.ProjectNumber}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function printDashboard() {
    window.print();
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log('Oracle Fusion PPM Budget Dashboard loaded');
    console.log('API Endpoint: /fscmRestApi/resources/11.13.18.05/projectBudgets');
});

// Made with Bob
