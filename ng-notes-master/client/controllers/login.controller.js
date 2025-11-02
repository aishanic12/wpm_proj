angular.module('diariumApp')
.controller('LoginController', function($scope) {
  $scope.vm = {};
  $scope.vm.signin = function() {
    alert('Sign-in logic goes here!');
  };
});
