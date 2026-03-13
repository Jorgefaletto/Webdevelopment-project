// Function to handle button click
function handleButtonClick() {
	alert('Button was clicked!');
}

// Attach event listener to button with id 'myButton' when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
	var button = document.getElementById('myButton');
	if (button) {
		button.addEventListener('click', handleButtonClick);
	}
});
