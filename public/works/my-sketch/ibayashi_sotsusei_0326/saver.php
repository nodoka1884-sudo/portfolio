<?php
ini_set('display_errors',1);

	$fName = stripslashes($_POST['fileName']);
	$data = stripslashes($_POST['json_string']);
	file_put_contents($fName , $data);
	/*
	$contents = json_decode($data, true);
	if($contents === null){
		throw new Exception('invalid json');
	}
	$fileprefix = $contents["fileprefix"];
	$ptData = $contents["pointData"];
	forEach($ptData as $content){
		$type = $content["type"];
		$pts = $content["points"];
		$file = fopen("./output/" . $fileprefix . "_" . $type . ".csv", "w");
		$csv_header = array(
			'x', 'y'
		);
		fputcsv($file, $csv_header);
		forEach($pts as $pt){
				$line = array($pt["x"], $pt["y"]);
				fputcsv($file, $line);
		}
		fclose($file);
	}
	*/
?>
