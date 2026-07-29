<?php
$dirName = stripslashes($_POST['directory']);
$res = array();
if ($handle = opendir($dirName)) {
  while (false !== ($file = readdir($handle)))
  {
    if ($file != "." && $file != "..")
    {
      array_push($res, $file);
      //            $thelist .= '<LI><a href="'.$file.'">'.$file.'</a>';
    }
  }
  closedir($handle);
}
echo json_encode($res);
?>
