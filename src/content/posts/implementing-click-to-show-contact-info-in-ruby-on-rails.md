---
title: "Implementing \"Click to show contact info\" in Ruby on Rails"
pubDatetime: 2015-03-06T12:00:00Z
description: "I've been looking at Craigslist a lot lately, and one cool feature they have is the \"Click to show contact info\" functionality that hides email addres"
tags:
  - "coding"
  - "click-to-show"
  - "craigslist"
  - "jquery"
  - "ruby-on-rails"
---

I've been looking at Craigslist a lot lately, and one cool feature they have is the "Click to show contact info" functionality that hides email addresses and phone numbers until the user clicks. I presume the rationale is to prevent crawlers from harvesting that information, but whatever the reason, I wanted to implement it myself in Ruby on Rails. Here's how I did it, using a phone book application for my demo.

\[Note: New or changed code is **bold and green**.\]

1) Create a new Rails app and add a Person model:

```
$ rails new phonebook
$ cd phonebook
$ rails generate scaffold Person email:string phone:string
$ rake db:migrate
```

2) Add a route for getting the person's contact info:

`**config/routes.rb**`

```
get "people/:id/get_contact_info" => "people#get_contact_info"
```

3) Implement the route in the controller:

`**app/controllers/people_controller.rb**`

```
before_action :set_person, only: [:show, :edit, :update, :destroy, :get_contact_info]

def get_contact_info
  respond_to do |format|
    format.json { render json: { "email" => @person.email, "phone" => @person.phone } }
  end
end
```

4) Finally, call the route from the view with a little bit of jQuery ajax:

`**app/views/people/show.html.erb**`

```
<p id="notice"><%= notice %></p>

">

<p>
  <strong>Email:</strong>
  Click to show contact info
</p>

<p>
  <strong>Phone:</strong>
  Click to show contact info
</p>

<%= link_to 'Edit', edit_person_path(@person) %> |
<%= link_to 'Back', people_path %>

// Retrieve the contact info when requested.
$('.show_info').click(function() {
  url = $('#container').data("person-id") + "/get_contact_info";
  $.get( url, function( data ) {
    $('#person_email').html(data.email);
    $('#person_phone').html(data.phone);
  });

  $('.show_info').off( "click" );
});
```

5) Start up the app, navigate to `"localhost:3000/people"`, create a person, and click to see the magic!
