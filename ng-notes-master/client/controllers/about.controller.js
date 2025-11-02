angular.module('diariumApp')
.controller('AboutController', function($scope) {
  
  // Basic page information
  $scope.appName = 'Diarium';
  $scope.tagline = 'Your Personal Digital Diary 💜';
  
  // About sections
  $scope.features = [
    {
      icon: 'fa-pen-fancy',
      title: 'Express Freely',
      description: 'Write your thoughts, feelings, and reflections without limits. Diarium gives you a safe, calm space to express yourself.'
    },
    {
      icon: 'fa-calendar-check',
      title: 'Organize by Date',
      description: 'Automatically organizes entries by date so you can look back and relive your best moments easily.'
    },
    {
      icon: 'fa-lock',
      title: 'Private & Secure',
      description: 'Your notes stay yours. All entries are stored securely with options to back them up or keep them offline.'
    },
    {
      icon: 'fa-palette',
      title: 'Pastel-Themed Design',
      description: 'Enjoy a soothing interface with gentle pastel tones to make journaling relaxing and beautiful.'
    }
  ];

  // Credits
  $scope.developer = {
    name: 'Aishani Chaganti',
    message: 'Built with ❤️ using the MEAN stack (MongoDB, Express, AngularJS, Node.js).'
  };
});

app.controller('aboutController', function($scope) {
  console.log("AboutController loaded");
});