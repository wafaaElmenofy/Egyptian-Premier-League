document.getElementById('table-section').innerHTML = `
  <div class="table-wrapper">
    <table class="table table-striped table-bordered text-center mb-0">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Team</th>
          <th>P</th>
          <th>W</th>
          <th>D</th>
          <th>L</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>1</td><td>Zamalek</td><td>4</td><td>3</td><td>1</td><td>0</td><td>10</td></tr>
        <tr><td>2</td><td>Al Masry</td><td>4</td><td>2</td><td>2</td><td>0</td><td>8</td></tr>
        <tr><td>3</td><td>Pyramids</td><td>5</td><td>2</td><td>2</td><td>1</td><td>8</td></tr>
        <tr><td>4</td><td>ENPPI</td><td>5</td><td>2</td><td>2</td><td>1</td><td>8</td></tr>
        <tr><td>5</td><td>Petrojet</td><td>4</td><td>2</td><td>2</td><td>0</td><td>8</td></tr>

        <!-- SHOW MORE -->
        <tr class="extra" style="display:none;"><td>6</td><td>Ghazl El Mahalla</td><td>5</td><td>1</td><td>4</td><td>0</td><td>7</td></tr>
        <tr class="extra" style="display:none;"><td>7</td><td>Modern Sport</td><td>4</td><td>2</td><td>1</td><td>1</td><td>7</td></tr>
        <tr class="extra" style="display:none;"><td>8</td><td>S.C. Ceramica</td><td>4</td><td>2</td><td>1</td><td>1</td><td>7</td></tr>
        <tr class="extra" style="display:none;"><td>9</td><td>ZED FC</td><td>5</td><td>1</td><td>3</td><td>1</td><td>6</td></tr>
        <tr class="extra" style="display:none;"><td>10</td><td>Smouha</td><td>4</td><td>1</td><td>3</td><td>0</td><td>6</td></tr>
        <tr class="extra" style="display:none;"><td>11</td><td>El Gouna</td><td>4</td><td>1</td><td>3</td><td>0</td><td>6</td></tr>
        <tr class="extra" style="display:none;"><td>12</td><td>Al Ahly</td><td>4</td><td>1</td><td>2</td><td>1</td><td>5</td></tr>
        <tr class="extra" style="display:none;"><td>13</td><td>Haras El Hodood</td><td>3</td><td>1</td><td>2</td><td>0</td><td>5</td></tr>
        <tr class="extra" style="display:none;"><td>14</td><td>Talaea El Gaish</td><td>5</td><td>1</td><td>2</td><td>2</td><td>5</td></tr>
        <tr class="extra" style="display:none;"><td>15</td><td>Wadi Degla</td><td>4</td><td>1</td><td>1</td><td>2</td><td>4</td></tr>
        <tr class="extra" style="display:none;"><td>16</td><td>Bank Al Ahly</td><td>5</td><td>0</td><td>4</td><td>1</td><td>4</td></tr>
        <tr class="extra" style="display:none;"><td>17</td><td>Ismaily</td><td>5</td><td>1</td><td>1</td><td>3</td><td>4</td></tr>
        <tr class="extra" style="display:none;"><td>18</td><td>Al Ittihad</td><td>5</td><td>1</td><td>1</td><td>3</td><td>4</td></tr>
        <tr class="extra" style="display:none;"><td>19</td><td>Kahraba Ismailia</td><td>4</td><td>0</td><td>2</td><td>2</td><td>2</td></tr>
        <tr class="extra" style="display:none;"><td>20</td><td>Al Mokawloon</td><td>5</td><td>0</td><td>2</td><td>3</td><td>2</td></tr>
        <tr class="extra" style="display:none;"><td>21</td><td>Farco</td><td>4</td><td>0</td><td>1</td><td>3</td><td>1</td></tr>
      </tbody>
    </table>
  </div>
  <div class="text-center mt-2">
    <button class="btn btn-outline-primary btn-sm" id="showMoreBtn"><i class="fa-solid fa-arrow-down"></i> Show More</button>
  </div>
`;


document.getElementById('showMoreBtn').addEventListener('click', function() {
  var extras = document.querySelectorAll('.extra');
  var isHidden = extras[0].style.display === 'none';

  // Show or hide the hidden rows
  for (var i = 0; i < extras.length; i++) {
    if (isHidden) {
      extras[i].style.display = 'table-row';
    } else {
      extras[i].style.display = 'none';
    }
  }

  // Change the button text with the icon
  if (isHidden) {
    this.innerHTML = '<i class="fa-solid fa-arrow-up"></i> Show Less';
  } else {
    this.innerHTML = '<i class="fa-solid fa-arrow-down"></i> Show More';
  }
});

