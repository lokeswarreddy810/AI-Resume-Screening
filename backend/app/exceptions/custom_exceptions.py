class UserAlreadyExistsException(Exception):
    pass


class InvalidCredentialsException(Exception):
    pass


class UnauthorizedException(Exception):
    pass


class ForbiddenException(Exception):
    pass


class CandidateNotFoundException(Exception):
    pass


class JobNotFoundException(Exception):
    pass


class ResumeParsingException(Exception):
    pass


class AIProcessingException(Exception):
    pass

class AIServiceException(Exception):

    def __init__(self, message: str):
        self.message = message
        super().__init__(message)