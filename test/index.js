import TollCalculator from './js/TollCalculator.js';
import VehicleType from './js/VehicleType.js';
import TollPricing from './js/TollPricing.js';

function capitalizeText(text) {
    return text
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

let currentData = null;

// Vehicle select change handler
document.getElementById('vehicleSelect').addEventListener('change', function() {
    const vehicleName = this.value;
    if(vehicleName){
        const vehicle = VehicleType.getVehicleByName(vehicleName);
        const golongan = TollPricing.getTollMultiplier(vehicle);
        const efficiency = vehicle.getFuelEfficiency();
        document.getElementById('vehicleInfo').textContent = 
            `${vehicleName} | ${golongan} | ${efficiency} km/liter`;
    }
});

// Submit button click handler
document.getElementById('submitBtn').onclick = function(){
    const origin = document.getElementById('originInput').value;
    const destination = document.getElementById('destinationInput').value;
    const vehicleName = document.getElementById('vehicleSelect').value;

    if(!origin || !destination){
        alert('Please enter both origin and destination');
        return;
    }

    if(!vehicleName){
        alert('Please select a vehicle type');
        return;
    }

    const vehicle = VehicleType.getVehicleByName(vehicleName);
    const analysis = TollCalculator.analyzeRoute(origin, destination, vehicle);

    if(analysis === null){
        alert('No route found from ' + origin + ' to ' + destination);
        return;
    }

    // Debug logging
    console.log('Analysis:', analysis);
    console.log('Path:', analysis.path);
    console.log('Total Cost:', analysis.totalCost);
    console.log('Fuel Cost:', analysis.fuelCost);

    // Display route path
    document.getElementById('routePath').textContent = analysis.path.join(' → ');

    // Display costs
    const tollCost = analysis.totalCost;
    const fuelCost = analysis.fuelCost;
    const totalCost = tollCost + fuelCost;

    document.getElementById('tollCostResult').textContent = 'Rp ' + TollCalculator.formatCurrency(tollCost);
    document.getElementById('fuelCostResult').textContent = 'Rp ' + TollCalculator.formatCurrency(fuelCost);
    document.getElementById('totalCostResult').textContent = 'Rp ' + TollCalculator.formatCurrency(totalCost);

    // Calculate driver salary
    const driverSalary = TollCalculator.getDriverSalary(vehicleName);

    // Store current data
    currentData = {
        origin: origin,
        destination: destination,
        vehicle: vehicleName,
        tollCost: tollCost,
        fuelCost: fuelCost,
        driverSalary: driverSalary,
        totalCost: totalCost
    };
};

document.getElementById('addTripBtn').addEventListener('click', function() {
    if(currentData){
        const tableBody = document.querySelector('#tripTable tbody');
        const row = tableBody.insertRow();

        const tableTotal = currentData.tollCost + currentData.fuelCost + currentData.driverSalary;
        row.innerHTML = `
            <td>${capitalizeText(currentData.origin)}</td>
            <td>${capitalizeText(currentData.destination)}</td>
            <td>${currentData.vehicle}</td>
            <td>Rp ${TollCalculator.formatCurrency(currentData.tollCost)}</td>
            <td>Rp ${TollCalculator.formatCurrency(currentData.fuelCost)}</td>
            <td>Rp ${TollCalculator.formatCurrency(currentData.driverSalary)}</td>
            <td>Rp ${TollCalculator.formatCurrency(tableTotal)}</td>
        `;
    }

    // Clear current data
    currentData = null;
    // Clear inputs
    document.getElementById('originInput').value = '';
    document.getElementById('destinationInput').value = '';
    
    // Reset combo box to placeholder
    document.getElementById('vehicleSelect').selectedIndex = 0;
    document.getElementById('vehicleInfo').textContent = '';
    
    // Clear messages
    document.getElementById('routePath').textContent = '';
    document.getElementById('tollCostResult').textContent = '';
    document.getElementById('fuelCostResult').textContent = '';
    document.getElementById('totalCostResult').textContent = '';
});

document.getElementById('clearTableBtn').addEventListener('click', function() {
    if(confirm('Are you sure you want to clear the table? This action cannot be undone.')){
        const tableBody = document.querySelector('#tripTable tbody');
        tableBody.innerHTML = '';
    }
});

document.getElementById('saveTableBtn').addEventListener('click', function() {
    
    if(!confirm('Do you want to save the trip data as a PDF report?')){
        return;
    }

    const tableBody = document.querySelector('#tripTable tbody');

    // check if table has data
    if(tableBody.rows.length === 0){
        alert('No data to save! Please add trips first.');
        return;
    }

    // get jsPDF from the global window object
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // add title
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('Litusa Transportation Cost Report', 14, 20);

    // add date
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    doc.text(`Date: ${currentDate}`, 14, 28);

    // prepare table data
    const tableData = [];
    let grandTotal = 0;

    for(let i = 0; i < tableBody.rows.length; i++){
        const row = tableBody.rows[i];
        const cells = row.cells;

        // extract numeric value from formatted currency
        const totalCostText = cells[6].textContent
                                        .replace('Rp ', '')
                                        .replace(/\./g, '')
                                        .replace(/,/g, '.');
        const totalCost = parseFloat(totalCostText);
        grandTotal += totalCost;

        tableData.push([
            cells[0].textContent, // Origin
            cells[1].textContent, // Destination
            cells[2].textContent, // Vehicle Type
            cells[3].textContent, // Toll Cost
            cells[4].textContent, // Fuel Cost
            cells[5].textContent, // Driver Salary
            cells[6].textContent  // Total Cost
        ]);
    }

    // Generate table in PDF
    doc.autoTable({
        head: [['Origin', 'Destination', 'Vehicle', 'Toll Cost', 'Fuel Cost', 'Driver Salary', 'Total Cost']],
        body: tableData,
        startY: 35,
        theme: 'grid',
        styles: {
            fontSize: 9,
            cellPadding: 3
        },
        headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
            fontStyle: 'bold'
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245]
        }
    });

    // Add grand total
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(`Grand Total: Rp ${TollCalculator.formatCurrency(Math.round(grandTotal))}`, 14, finalY);

    // Save PDF
    const fileName = `Litusa_Transport_Report_${new Date().toISOString().slice(0,10)}.pdf`;
    doc.save(fileName);

    alert('PDF saved successfully!');
});