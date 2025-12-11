<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\WelcomeEmail;



class MailController extends Controller
{
    public function senddMail()
    {
        $to = "raoamit558@gmail.com";
        $msg = "hi amit";
        $subject = "noman";
        
        //return "send mail";
     Mail::to($to)->send(new WelcomeEmail($msg , $subject));

    }
}
