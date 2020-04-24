function json2table(json, classes) {

  try {
    var cols = Object.keys(json[0]);
    var headerRow = '';
    var bodyRows = '';

    classes = classes || '';

    cols.map(function(col) {
      headerRow += '<th align="left" scope="col">' + capitalizeFirstLetter(col) + '</th>';
    });

    json.map(function(row) {
       bodyRows += '<tr>';

       // To do: Loop over object properties and create cells  
       cols.map(function(colName) {
         bodyRows += '<td align="left">' + row[colName] + '</td>';
       })
        
        bodyRows += '</tr>';
     });

     return '<table class="' +
             classes +
            '"><thead class="thead-dark"><tr>' + 
             headerRow + 
             '</tr></thead><tbody>' + 
             bodyRows + 
             '</tbody></table>'; 
  }
  catch (errorMessage) {
    return ''
  }  

}


function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function isEmptyObject(obj) {
  return !Object.keys(obj).length;
}

module.exports = json2table