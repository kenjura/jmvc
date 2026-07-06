var ExcelProvider = {};

ExcelProvider.getSheet = function(sheetName, onComplete, onError) {
	var url = Application.config.serviceUrl;
	url += '?sheet='+sheetName;
	
	//if (Application.config.useProxy) url = Application.config.proxyUrl + '?url=' + escape(url);
		
	return ExcelProvider.invokeService(url, onComplete, null);
}

ExcelProvider.invokeService = function(url, onComplete, onError) {
	// if onComplete is not provided, it is assumed you want to run in sychronous mode

	verbose('ExcelProvider > invokeService > begin');
	if (onError == null) onError = ExcelProvider.handleGenericError;
	
	var xmlhttp = new XMLHttpRequest();
	var async = onComplete != null;
	xmlhttp.open("GET",url,async);

	if (async) {
		xmlhttp.onreadystatechange = function() {
			//verbose("readyState="+this.readyState);
			if (this.readyState=='4') {
				if (this.status=='200') {
					ExcelProvider.handleSuccess(xmlhttp, onComplete);
				} else {
					onError.call(this, xmlhttp);
				}
			} else {
				//info("this.readyState != 4, "+this.status);
			}
		}
	}
	xmlhttp.send();
	
	if (!async) return JSON.parse(xmlhttp.responseText);
}

ExcelProvider.handleSuccess = function(xmlhttp, onComplete) {
	var text = xmlhttp.responseText;
	var json = JSON.parse(text);
	
	// to do: validate xml here, handle errors, use responseText for a clue as to what happened
	// for now...
	
	onComplete.call(this, json);
}

ExcelProvider.handleGenericError = function(xmlhttp) {
	alert('Generic error');
}