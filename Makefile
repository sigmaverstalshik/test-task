###############################
# Common defaults/definitions #
###############################

# Checks two given strings for equality.
eq = $(if $(or $(1),$(2)),$(and $(findstring $(1),$(2)),\
                                $(findstring $(2),$(1))),1)




###########
# Aliases #
###########

down: docker.down


up: docker.up


logs: docker.logs




###################
# Docker commands #
###################

# Stop Docker Compose environment and remove all related containers.
#
# Usage:
#	make docker.down

docker.down:
	-docker compose down


# Run Docker Compose environment. The migration service exits on success.
#
# Usage:
#	make docker.up [( [background=no]
#	                | background=yes [log=(no|yes)] )]

docker.up:
	docker compose up --build \
		$(if $(call eq,$(background),yes),-d --wait,--abort-on-container-failure)
ifeq ($(background),yes)
ifeq ($(log),yes)
	docker compose logs -f
endif
endif




# Follow logs from both application replicas.
#
# Usage:
#	make docker.logs

docker.logs:
	docker compose logs -f app




##################
# .PHONY section #
##################

.PHONY: down up logs \
        docker.down docker.up docker.logs
