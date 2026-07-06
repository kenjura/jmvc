var LoadConfigCommand = {};
LoadConfigCommand.execute = function() {
	verbose('LoadConfigCommand> execute > begin.');
	
	var config = new Config();
	
	// to-do: get from an XML or something
	// for now, hard-coded
	
	// environment
	config.serviceUrl = 'data/getExcel.php';
	config.templateRoot = 'js/view/templates/';
	
	Application.config = config;
}