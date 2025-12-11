<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PaymentProofEmail extends Mailable
{
    use Queueable, SerializesModels;

    public $msg;
    public $sub;
    public $proofId;

    /**
     * Create a new message instance.
     *
     * @param string $msg
     * @param string $subject
     * @return void
     */
    public function __construct($msg, $subject , $transictionID)
    {
        // Corrected the assignment to class properties
        $this->msg = $msg;
        $this->sub = $subject;
        $this->proofId = $transictionID;
    }

    /**
     * Get the message envelope.
     *
     * @return \Illuminate\Mail\Mailables\Envelope
     */
    public function envelope()
    {
        return new Envelope(
            subject: $this->sub // Corrected access to the class property
        );
    }

    /**
     * Get the message content definition.
     *
     * @return \Illuminate\Mail\Mailables\Content
     */
    public function content()
    {
        return new Content(
            view: 'payment_proof', // You can pass the data to the view if needed
            with: [
                'msg' => $this->msg
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array
     */
    public function attachments()
    {
        return [];
    }
}

